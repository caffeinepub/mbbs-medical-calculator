import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, AlertTriangle, Info, Calculator as CalcIcon, Loader2 } from "lucide-react";
import { useListAllDrugs, useSearchDrugs, useCalculateDose } from "../hooks/useQueries";
import { DrugCategory, type Drug, type Dose, DoseForm } from "../backend.d";
import { getCategoryLabel, getCategoryColor } from "../utils/medical";
import { toast } from "sonner";

export default function DrugCalculatorPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDrug, setSelectedDrug] = useState<Drug | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<DrugCategory | null>(null);
  
  // Dose calculator form state
  const [weight, setWeight] = useState("");
  const [age, setAge] = useState("");
  const [renalFunction, setRenalFunction] = useState("");
  const [calculatedDose, setCalculatedDose] = useState<Dose | null>(null);

  // Queries
  const { data: allDrugs = [], isLoading: isLoadingAll } = useListAllDrugs(0, 100);
  const { data: searchResults = [], isLoading: isSearching } = useSearchDrugs(searchQuery);
  const calculateDoseMutation = useCalculateDose();

  // Filter drugs
  const displayedDrugs = useMemo(() => {
    let drugs = searchQuery.length > 0 ? searchResults : allDrugs;
    
    if (selectedCategory) {
      drugs = drugs.filter((drug) => drug.category === selectedCategory);
    }
    
    return drugs;
  }, [searchQuery, searchResults, allDrugs, selectedCategory]);

  // Group drugs by category
  const drugsByCategory = useMemo(() => {
    const grouped: Record<DrugCategory, Drug[]> = {} as Record<DrugCategory, Drug[]>;
    
    Object.values(DrugCategory).forEach((category) => {
      grouped[category] = displayedDrugs.filter((drug) => drug.category === category);
    });
    
    return grouped;
  }, [displayedDrugs]);

  const handleCalculateDose = async () => {
    if (!selectedDrug) return;
    
    const weightNum = parseFloat(weight);
    const ageNum = parseInt(age);
    const renalNum = parseFloat(renalFunction);
    
    if (isNaN(weightNum) || weightNum <= 0) {
      toast.error("Please enter a valid weight");
      return;
    }
    if (isNaN(ageNum) || ageNum <= 0) {
      toast.error("Please enter a valid age");
      return;
    }
    if (isNaN(renalNum) || renalNum < 0) {
      toast.error("Please enter a valid renal function");
      return;
    }
    
    try {
      const result = await calculateDoseMutation.mutateAsync({
        drugName: selectedDrug.genericName,
        weight: weightNum,
        age: ageNum,
        renalFunction: renalNum,
      });
      setCalculatedDose(result);
      toast.success("Dose calculated successfully");
    } catch (error) {
      toast.error("Failed to calculate dose");
    }
  };

  const isLoading = isLoadingAll || isSearching;

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Drug Dose Calculator</h1>
        <p className="text-muted-foreground">
          Search for drugs, view detailed information, and calculate patient-specific doses
        </p>
      </div>

      <div className="grid lg:grid-cols-[350px_1fr] gap-6">
        {/* Sidebar - Drug List */}
        <aside className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Search Drugs</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search drug name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              
              {/* Category filter */}
              <div>
                <Label className="text-xs font-medium mb-2 block">Filter by Category</Label>
                <div className="flex flex-wrap gap-1">
                  <Badge
                    variant={selectedCategory === null ? "default" : "outline"}
                    className="cursor-pointer text-xs"
                    onClick={() => setSelectedCategory(null)}
                  >
                    All
                  </Badge>
                  {Object.values(DrugCategory).map((category) => (
                    <Badge
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      className="cursor-pointer text-xs"
                      onClick={() => setSelectedCategory(category)}
                    >
                      {getCategoryLabel(category)}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Drug List */}
          <Card className="flex-1">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">
                Drugs ({displayedDrugs.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[600px]">
                {isLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                  </div>
                ) : displayedDrugs.length === 0 ? (
                  <div className="p-4 text-center text-sm text-muted-foreground">
                    No drugs found
                  </div>
                ) : (
                  <Accordion type="single" collapsible className="w-full">
                    {Object.entries(drugsByCategory).map(([category, drugs]) => {
                      if (drugs.length === 0) return null;
                      return (
                        <AccordionItem key={category} value={category}>
                          <AccordionTrigger className="px-4 py-2 hover:bg-muted/50">
                            <div className="flex items-center gap-2">
                              <div
                                className="w-1 h-6 rounded-full"
                                style={{
                                  backgroundColor: `oklch(var(--${getCategoryColor(category as DrugCategory)}))`,
                                }}
                              />
                              <span className="font-medium text-sm">
                                {getCategoryLabel(category as DrugCategory)} ({drugs.length})
                              </span>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent className="pb-0">
                            <div className="space-y-1 pl-4">
                              {drugs.map((drug) => (
                                <button
                                  key={drug.genericName}
                                  onClick={() => setSelectedDrug(drug)}
                                  className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                                    selectedDrug?.genericName === drug.genericName
                                      ? "bg-primary text-primary-foreground"
                                      : "hover:bg-muted"
                                  }`}
                                >
                                  {drug.genericName}
                                </button>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      );
                    })}
                  </Accordion>
                )}
              </ScrollArea>
            </CardContent>
          </Card>
        </aside>

        {/* Main Content - Drug Details */}
        <main>
          {selectedDrug ? (
            <DrugDetailView
              drug={selectedDrug}
              weight={weight}
              setWeight={setWeight}
              age={age}
              setAge={setAge}
              renalFunction={renalFunction}
              setRenalFunction={setRenalFunction}
              calculatedDose={calculatedDose}
              onCalculate={handleCalculateDose}
              isCalculating={calculateDoseMutation.isPending}
            />
          ) : (
            <Card className="h-full flex items-center justify-center min-h-[600px]">
              <CardContent className="text-center py-12">
                <Info className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg font-medium mb-2">No Drug Selected</p>
                <p className="text-sm text-muted-foreground">
                  Select a drug from the list to view details and calculate doses
                </p>
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    </div>
  );
}

interface DrugDetailViewProps {
  drug: Drug;
  weight: string;
  setWeight: (v: string) => void;
  age: string;
  setAge: (v: string) => void;
  renalFunction: string;
  setRenalFunction: (v: string) => void;
  calculatedDose: Dose | null;
  onCalculate: () => void;
  isCalculating: boolean;
}

function DrugDetailView({
  drug,
  weight,
  setWeight,
  age,
  setAge,
  renalFunction,
  setRenalFunction,
  calculatedDose,
  onCalculate,
  isCalculating,
}: DrugDetailViewProps) {
  const categoryColor = getCategoryColor(drug.category);
  
  return (
    <div className="space-y-4">
      {/* Drug Header */}
      <Card className={`border-l-4`} style={{ borderLeftColor: `oklch(var(--${categoryColor}))` }}>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl mb-2">{drug.genericName}</CardTitle>
              <div className="flex flex-wrap gap-2">
                <Badge style={{ backgroundColor: `oklch(var(--${categoryColor}))`, color: 'white' }}>
                  {getCategoryLabel(drug.category)}
                </Badge>
                {drug.brandNames.map((brand) => (
                  <Badge key={brand} variant="outline">
                    {brand}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Tabs defaultValue="info" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="info">Drug Information</TabsTrigger>
          <TabsTrigger value="calculator">Dose Calculator</TabsTrigger>
        </TabsList>

        <TabsContent value="info" className="space-y-4 mt-4">
          {/* Indications */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Indications</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-1">
                {drug.indications.map((indication, idx) => (
                  <li key={idx} className="text-sm">
                    {indication}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Adult Doses */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Adult Doses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {drug.adultDoses.map((dose, idx) => (
                  <DoseDisplay key={idx} dose={dose} />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Pediatric Doses */}
          {drug.pediatricDoses.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Pediatric Doses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {drug.pediatricDoses.map((dose, idx) => (
                    <DoseDisplay key={idx} dose={dose} />
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Max Daily Dose */}
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <strong>Maximum Daily Dose:</strong> {drug.maxDailyDose} {drug.adultDoses[0]?.unit || "mg"}
            </AlertDescription>
          </Alert>

          {/* Contraindications */}
          {drug.contraindications.length > 0 && (
            <Card className="border-destructive">
              <CardHeader>
                <CardTitle className="text-lg text-destructive">Contraindications</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-1">
                  {drug.contraindications.map((contra, idx) => (
                    <li key={idx} className="text-sm">
                      {contra}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Adjustments */}
          {(drug.renalAdjustment || drug.hepaticAdjustment) && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Dose Adjustments</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {drug.renalAdjustment && (
                  <div>
                    <h4 className="font-medium text-sm mb-1">Renal Impairment</h4>
                    <p className="text-sm text-muted-foreground">
                      {drug.renalAdjustment.description} (Factor: {drug.renalAdjustment.factor}x)
                    </p>
                  </div>
                )}
                {drug.hepaticAdjustment && (
                  <div>
                    <h4 className="font-medium text-sm mb-1">Hepatic Impairment</h4>
                    <p className="text-sm text-muted-foreground">
                      {drug.hepaticAdjustment.description} (Factor: {drug.hepaticAdjustment.factor}x)
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="calculator" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalcIcon className="h-5 w-5" />
                Patient-Specific Dose Calculator
              </CardTitle>
              <CardDescription>
                Enter patient parameters to calculate adjusted dose
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    placeholder="70"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    min="0"
                    step="0.1"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="age">Age (years)</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="30"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    min="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="renal">
                    Creatinine Clearance (mL/min)
                  </Label>
                  <Input
                    id="renal"
                    type="number"
                    placeholder="90"
                    value={renalFunction}
                    onChange={(e) => setRenalFunction(e.target.value)}
                    min="0"
                    step="0.1"
                  />
                </div>
              </div>

              <Button
                onClick={onCalculate}
                disabled={isCalculating}
                className="w-full"
                size="lg"
              >
                {isCalculating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Calculating...
                  </>
                ) : (
                  "Calculate Dose"
                )}
              </Button>

              {calculatedDose && (
                <>
                  <Separator />
                  <div className="bg-accent/10 p-4 rounded-lg space-y-2">
                    <h4 className="font-semibold text-sm text-accent-foreground">
                      Calculated Dose
                    </h4>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                      <div className="text-muted-foreground">Route:</div>
                      <div className="font-mono font-medium">
                        {calculatedDose.form.toUpperCase()}
                      </div>
                      <div className="text-muted-foreground">Amount:</div>
                      <div className="font-mono font-medium text-lg">
                        {calculatedDose.amount} {calculatedDose.unit}
                      </div>
                      <div className="text-muted-foreground">Frequency:</div>
                      <div className="font-mono font-medium">
                        {calculatedDose.frequency}
                      </div>
                    </div>
                  </div>
                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertDescription className="text-xs">
                      This is a calculated recommendation. Always verify with hospital protocols and consider individual patient factors.
                    </AlertDescription>
                  </Alert>
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function DoseDisplay({ dose }: { dose: Dose }) {
  const formLabels: Record<DoseForm, string> = {
    [DoseForm.oral]: "Oral",
    [DoseForm.iv]: "Intravenous",
    [DoseForm.im]: "Intramuscular",
  };

  return (
    <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
      <Badge variant="secondary" className="mt-0.5">
        {formLabels[dose.form]}
      </Badge>
      <div className="flex-1">
        <div className="font-mono font-semibold text-base">
          {dose.amount} {dose.unit}
        </div>
        <div className="text-sm text-muted-foreground">{dose.frequency}</div>
      </div>
    </div>
  );
}
