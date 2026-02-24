import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Calculator } from "lucide-react";
import { useCalculateBMI, useCalculateBSA, useCalculateAnionGap } from "../hooks/useQueries";
import {
  calculateCreatinineClearance,
  calculateGlasgowComaScale,
  calculateApgar,
  calculateCorrectedCalcium,
  calculateFENa,
  calculateSerumOsmolality,
  calculateGFR_MDRD,
  calculateGFR_CKD_EPI,
  type CalculatorResult,
} from "../utils/medical";

export default function ClinicalCalculatorsPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Clinical Calculators</h1>
        <p className="text-muted-foreground">
          Essential medical calculators with instant results and clinical interpretations
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <BMICalculator />
        <BSACalculator />
        <CreatinineClearanceCalculator />
        <GFRCalculator type="MDRD" />
        <GFRCalculator type="CKD-EPI" />
        <GlasgowComaCalculator />
        <ApgarCalculator />
        <AnionGapCalculator />
        <CorrectedCalciumCalculator />
        <FENaCalculator />
        <SerumOsmolalityCalculator />
      </div>
    </div>
  );
}

function BMICalculator() {
  const [weight, setWeight] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [result, setResult] = useState<CalculatorResult | null>(null);

  const weightNum = weight ? parseFloat(weight) : null;
  const heightNum = height ? parseFloat(height) : null;

  const { data: backendResult } = useCalculateBMI(weightNum, heightNum);

  const handleCalculate = () => {
    if (backendResult) {
      setResult(backendResult);
    }
  };

  return (
    <CalculatorCard
      title="BMI Calculator"
      description="Body Mass Index calculation"
      icon={<Calculator className="h-5 w-5" />}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="bmi-weight">Weight (kg)</Label>
            <Input
              id="bmi-weight"
              type="number"
              placeholder="70"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              min="0"
              step="0.1"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="bmi-height">Height (cm)</Label>
            <Input
              id="bmi-height"
              type="number"
              placeholder="170"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              min="0"
              step="0.1"
            />
          </div>
        </div>
        <Button onClick={handleCalculate} className="w-full" disabled={!weightNum || !heightNum}>
          Calculate BMI
        </Button>
        {result && <ResultDisplay result={result} />}
      </div>
    </CalculatorCard>
  );
}

function BSACalculator() {
  const [weight, setWeight] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [result, setResult] = useState<CalculatorResult | null>(null);

  const weightNum = weight ? parseFloat(weight) : null;
  const heightNum = height ? parseFloat(height) : null;

  const { data: backendResult } = useCalculateBSA(weightNum, heightNum);

  const handleCalculate = () => {
    if (backendResult) {
      setResult(backendResult);
    }
  };

  return (
    <CalculatorCard
      title="BSA Calculator"
      description="Body Surface Area (Mosteller formula)"
      icon={<Calculator className="h-5 w-5" />}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="bsa-weight">Weight (kg)</Label>
            <Input
              id="bsa-weight"
              type="number"
              placeholder="70"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              min="0"
              step="0.1"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="bsa-height">Height (cm)</Label>
            <Input
              id="bsa-height"
              type="number"
              placeholder="170"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              min="0"
              step="0.1"
            />
          </div>
        </div>
        <Button onClick={handleCalculate} className="w-full" disabled={!weightNum || !heightNum}>
          Calculate BSA
        </Button>
        {result && <ResultDisplay result={result} />}
      </div>
    </CalculatorCard>
  );
}

function CreatinineClearanceCalculator() {
  const [age, setAge] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const [creatinine, setCreatinine] = useState<string>("");
  const [sex, setSex] = useState<"male" | "female">("male");
  const [result, setResult] = useState<CalculatorResult | null>(null);

  const handleCalculate = () => {
    const ageNum = parseInt(age);
    const weightNum = parseFloat(weight);
    const creatinineNum = parseFloat(creatinine);

    if (isNaN(ageNum) || isNaN(weightNum) || isNaN(creatinineNum)) return;

    const calculated = calculateCreatinineClearance(ageNum, weightNum, creatinineNum, sex);
    setResult(calculated);
  };

  return (
    <CalculatorCard
      title="Creatinine Clearance"
      description="Cockcroft-Gault formula"
      icon={<Calculator className="h-5 w-5" />}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="crcl-age">Age (years)</Label>
            <Input
              id="crcl-age"
              type="number"
              placeholder="30"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              min="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="crcl-weight">Weight (kg)</Label>
            <Input
              id="crcl-weight"
              type="number"
              placeholder="70"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              min="0"
              step="0.1"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="crcl-cr">Serum Creatinine (mg/dL)</Label>
          <Input
            id="crcl-cr"
            type="number"
            placeholder="1.0"
            value={creatinine}
            onChange={(e) => setCreatinine(e.target.value)}
            min="0"
            step="0.01"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="crcl-sex">Sex</Label>
          <Select value={sex} onValueChange={(v) => setSex(v as "male" | "female")}>
            <SelectTrigger id="crcl-sex">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button onClick={handleCalculate} className="w-full">
          Calculate
        </Button>
        {result && <ResultDisplay result={result} />}
      </div>
    </CalculatorCard>
  );
}

function GFRCalculator({ type }: { type: "MDRD" | "CKD-EPI" }) {
  const [age, setAge] = useState<string>("");
  const [sex, setSex] = useState<"male" | "female">("male");
  const [race, setRace] = useState<"black" | "other">("other");
  const [creatinine, setCreatinine] = useState<string>("");
  const [result, setResult] = useState<CalculatorResult | null>(null);

  const handleCalculate = () => {
    const ageNum = parseInt(age);
    const creatinineNum = parseFloat(creatinine);

    if (isNaN(ageNum) || isNaN(creatinineNum)) return;

    const calculated =
      type === "MDRD"
        ? calculateGFR_MDRD(ageNum, sex, race, creatinineNum)
        : calculateGFR_CKD_EPI(ageNum, sex, race, creatinineNum);
    setResult(calculated);
  };

  return (
    <CalculatorCard
      title={`GFR (${type})`}
      description={`Glomerular Filtration Rate - ${type} equation`}
      icon={<Calculator className="h-5 w-5" />}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor={`gfr-${type}-age`}>Age (years)</Label>
            <Input
              id={`gfr-${type}-age`}
              type="number"
              placeholder="30"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              min="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor={`gfr-${type}-cr`}>Serum Creatinine (mg/dL)</Label>
            <Input
              id={`gfr-${type}-cr`}
              type="number"
              placeholder="1.0"
              value={creatinine}
              onChange={(e) => setCreatinine(e.target.value)}
              min="0"
              step="0.01"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor={`gfr-${type}-sex`}>Sex</Label>
            <Select value={sex} onValueChange={(v) => setSex(v as "male" | "female")}>
              <SelectTrigger id={`gfr-${type}-sex`}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor={`gfr-${type}-race`}>Race</Label>
            <Select value={race} onValueChange={(v) => setRace(v as "black" | "other")}>
              <SelectTrigger id={`gfr-${type}-race`}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="other">Non-Black</SelectItem>
                <SelectItem value="black">Black/African American</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <Button onClick={handleCalculate} className="w-full">
          Calculate GFR
        </Button>
        {result && <ResultDisplay result={result} />}
      </div>
    </CalculatorCard>
  );
}

function GlasgowComaCalculator() {
  const [eye, setEye] = useState<string>("4");
  const [verbal, setVerbal] = useState<string>("5");
  const [motor, setMotor] = useState<string>("6");
  const [result, setResult] = useState<CalculatorResult | null>(null);

  const handleCalculate = () => {
    const eyeNum = parseInt(eye);
    const verbalNum = parseInt(verbal);
    const motorNum = parseInt(motor);

    if (isNaN(eyeNum) || isNaN(verbalNum) || isNaN(motorNum)) return;

    const calculated = calculateGlasgowComaScale(eyeNum, verbalNum, motorNum);
    setResult(calculated);
  };

  return (
    <CalculatorCard
      title="Glasgow Coma Scale"
      description="GCS scoring for consciousness level"
      icon={<Calculator className="h-5 w-5" />}
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="gcs-eye">Eye Opening (1-4)</Label>
          <Select value={eye} onValueChange={setEye}>
            <SelectTrigger id="gcs-eye">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 - None</SelectItem>
              <SelectItem value="2">2 - To pain</SelectItem>
              <SelectItem value="3">3 - To voice</SelectItem>
              <SelectItem value="4">4 - Spontaneous</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="gcs-verbal">Verbal Response (1-5)</Label>
          <Select value={verbal} onValueChange={setVerbal}>
            <SelectTrigger id="gcs-verbal">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 - None</SelectItem>
              <SelectItem value="2">2 - Incomprehensible</SelectItem>
              <SelectItem value="3">3 - Inappropriate</SelectItem>
              <SelectItem value="4">4 - Confused</SelectItem>
              <SelectItem value="5">5 - Oriented</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="gcs-motor">Motor Response (1-6)</Label>
          <Select value={motor} onValueChange={setMotor}>
            <SelectTrigger id="gcs-motor">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 - None</SelectItem>
              <SelectItem value="2">2 - Extension</SelectItem>
              <SelectItem value="3">3 - Abnormal flexion</SelectItem>
              <SelectItem value="4">4 - Normal flexion</SelectItem>
              <SelectItem value="5">5 - Localizes pain</SelectItem>
              <SelectItem value="6">6 - Obeys commands</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button onClick={handleCalculate} className="w-full">
          Calculate GCS
        </Button>
        {result && <ResultDisplay result={result} />}
      </div>
    </CalculatorCard>
  );
}

function ApgarCalculator() {
  const [heartRate, setHeartRate] = useState<string>("2");
  const [respEffort, setRespEffort] = useState<string>("2");
  const [muscleTone, setMuscleTone] = useState<string>("2");
  const [reflex, setReflex] = useState<string>("2");
  const [color, setColor] = useState<string>("2");
  const [result, setResult] = useState<CalculatorResult | null>(null);

  const handleCalculate = () => {
    const scores = [heartRate, respEffort, muscleTone, reflex, color].map((v) => parseInt(v));
    if (scores.some(isNaN)) return;

    const calculated = calculateApgar(...(scores as [number, number, number, number, number]));
    setResult(calculated);
  };

  return (
    <CalculatorCard
      title="APGAR Score"
      description="Newborn assessment scoring"
      icon={<Calculator className="h-5 w-5" />}
    >
      <div className="space-y-3">
        {[
          { label: "Heart Rate", value: heartRate, setter: setHeartRate },
          { label: "Respiratory Effort", value: respEffort, setter: setRespEffort },
          { label: "Muscle Tone", value: muscleTone, setter: setMuscleTone },
          { label: "Reflex Irritability", value: reflex, setter: setReflex },
          { label: "Color", value: color, setter: setColor },
        ].map((item) => (
          <div key={item.label} className="space-y-2">
            <Label htmlFor={`apgar-${item.label}`}>{item.label} (0-2)</Label>
            <Select value={item.value} onValueChange={item.setter}>
              <SelectTrigger id={`apgar-${item.label}`}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0">0</SelectItem>
                <SelectItem value="1">1</SelectItem>
                <SelectItem value="2">2</SelectItem>
              </SelectContent>
            </Select>
          </div>
        ))}
        <Button onClick={handleCalculate} className="w-full">
          Calculate APGAR
        </Button>
        {result && <ResultDisplay result={result} />}
      </div>
    </CalculatorCard>
  );
}

function AnionGapCalculator() {
  const [sodium, setSodium] = useState<string>("");
  const [chloride, setChloride] = useState<string>("");
  const [bicarbonate, setBicarbonate] = useState<string>("");
  const [result, setResult] = useState<CalculatorResult | null>(null);

  const sodiumNum = sodium ? parseFloat(sodium) : null;
  const chlorideNum = chloride ? parseFloat(chloride) : null;
  const bicarbonateNum = bicarbonate ? parseFloat(bicarbonate) : null;

  const { data: backendResult } = useCalculateAnionGap(sodiumNum, chlorideNum, bicarbonateNum);

  const handleCalculate = () => {
    if (backendResult) {
      setResult(backendResult);
    }
  };

  return (
    <CalculatorCard
      title="Anion Gap"
      description="Serum anion gap calculation"
      icon={<Calculator className="h-5 w-5" />}
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="ag-na">Sodium (mEq/L)</Label>
          <Input
            id="ag-na"
            type="number"
            placeholder="140"
            value={sodium}
            onChange={(e) => setSodium(e.target.value)}
            min="0"
            step="0.1"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="ag-cl">Chloride (mEq/L)</Label>
          <Input
            id="ag-cl"
            type="number"
            placeholder="105"
            value={chloride}
            onChange={(e) => setChloride(e.target.value)}
            min="0"
            step="0.1"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="ag-hco3">Bicarbonate (mEq/L)</Label>
          <Input
            id="ag-hco3"
            type="number"
            placeholder="24"
            value={bicarbonate}
            onChange={(e) => setBicarbonate(e.target.value)}
            min="0"
            step="0.1"
          />
        </div>
        <Button onClick={handleCalculate} className="w-full" disabled={!sodiumNum || !chlorideNum || !bicarbonateNum}>
          Calculate Anion Gap
        </Button>
        {result && <ResultDisplay result={result} />}
      </div>
    </CalculatorCard>
  );
}

function CorrectedCalciumCalculator() {
  const [calcium, setCalcium] = useState<string>("");
  const [albumin, setAlbumin] = useState<string>("");
  const [result, setResult] = useState<CalculatorResult | null>(null);

  const handleCalculate = () => {
    const calciumNum = parseFloat(calcium);
    const albuminNum = parseFloat(albumin);

    if (isNaN(calciumNum) || isNaN(albuminNum)) return;

    const calculated = calculateCorrectedCalcium(calciumNum, albuminNum);
    setResult(calculated);
  };

  return (
    <CalculatorCard
      title="Corrected Calcium"
      description="Calcium corrected for albumin"
      icon={<Calculator className="h-5 w-5" />}
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="ca-total">Total Calcium (mg/dL)</Label>
          <Input
            id="ca-total"
            type="number"
            placeholder="9.0"
            value={calcium}
            onChange={(e) => setCalcium(e.target.value)}
            min="0"
            step="0.1"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="ca-albumin">Albumin (g/dL)</Label>
          <Input
            id="ca-albumin"
            type="number"
            placeholder="4.0"
            value={albumin}
            onChange={(e) => setAlbumin(e.target.value)}
            min="0"
            step="0.1"
          />
        </div>
        <Button onClick={handleCalculate} className="w-full">
          Calculate Corrected Calcium
        </Button>
        {result && <ResultDisplay result={result} />}
      </div>
    </CalculatorCard>
  );
}

function FENaCalculator() {
  const [urineNa, setUrineNa] = useState<string>("");
  const [plasmaNa, setPlasmaNa] = useState<string>("");
  const [urineCr, setUrineCr] = useState<string>("");
  const [plasmaCr, setPlasmaCr] = useState<string>("");
  const [result, setResult] = useState<CalculatorResult | null>(null);

  const handleCalculate = () => {
    const values = [urineNa, plasmaNa, urineCr, plasmaCr].map(parseFloat);
    if (values.some(isNaN)) return;

    const calculated = calculateFENa(...(values as [number, number, number, number]));
    setResult(calculated);
  };

  return (
    <CalculatorCard
      title="Fractional Excretion of Sodium (FENa)"
      description="Helps differentiate causes of acute kidney injury"
      icon={<Calculator className="h-5 w-5" />}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="fena-una">Urine Na (mEq/L)</Label>
            <Input
              id="fena-una"
              type="number"
              placeholder="40"
              value={urineNa}
              onChange={(e) => setUrineNa(e.target.value)}
              min="0"
              step="0.1"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="fena-pna">Plasma Na (mEq/L)</Label>
            <Input
              id="fena-pna"
              type="number"
              placeholder="140"
              value={plasmaNa}
              onChange={(e) => setPlasmaNa(e.target.value)}
              min="0"
              step="0.1"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="fena-ucr">Urine Cr (mg/dL)</Label>
            <Input
              id="fena-ucr"
              type="number"
              placeholder="100"
              value={urineCr}
              onChange={(e) => setUrineCr(e.target.value)}
              min="0"
              step="0.1"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="fena-pcr">Plasma Cr (mg/dL)</Label>
            <Input
              id="fena-pcr"
              type="number"
              placeholder="1.0"
              value={plasmaCr}
              onChange={(e) => setPlasmaCr(e.target.value)}
              min="0"
              step="0.01"
            />
          </div>
        </div>
        <Button onClick={handleCalculate} className="w-full">
          Calculate FENa
        </Button>
        {result && <ResultDisplay result={result} />}
      </div>
    </CalculatorCard>
  );
}

function SerumOsmolalityCalculator() {
  const [sodium, setSodium] = useState<string>("");
  const [glucose, setGlucose] = useState<string>("");
  const [bun, setBun] = useState<string>("");
  const [result, setResult] = useState<CalculatorResult | null>(null);

  const handleCalculate = () => {
    const values = [sodium, glucose, bun].map(parseFloat);
    if (values.some(isNaN)) return;

    const calculated = calculateSerumOsmolality(...(values as [number, number, number]));
    setResult(calculated);
  };

  return (
    <CalculatorCard
      title="Serum Osmolality"
      description="Calculated serum osmolality"
      icon={<Calculator className="h-5 w-5" />}
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="osm-na">Sodium (mEq/L)</Label>
          <Input
            id="osm-na"
            type="number"
            placeholder="140"
            value={sodium}
            onChange={(e) => setSodium(e.target.value)}
            min="0"
            step="0.1"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="osm-glucose">Glucose (mg/dL)</Label>
          <Input
            id="osm-glucose"
            type="number"
            placeholder="100"
            value={glucose}
            onChange={(e) => setGlucose(e.target.value)}
            min="0"
            step="0.1"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="osm-bun">BUN (mg/dL)</Label>
          <Input
            id="osm-bun"
            type="number"
            placeholder="20"
            value={bun}
            onChange={(e) => setBun(e.target.value)}
            min="0"
            step="0.1"
          />
        </div>
        <Button onClick={handleCalculate} className="w-full">
          Calculate Osmolality
        </Button>
        {result && <ResultDisplay result={result} />}
      </div>
    </CalculatorCard>
  );
}

function CalculatorCard({
  title,
  description,
  icon,
  children,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          {icon}
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

function ResultDisplay({ result }: { result: CalculatorResult }) {
  // Determine badge variant based on interpretation
  let badgeVariant: "default" | "secondary" | "destructive" | "outline" = "default";
  const interp = result.interpretation.toLowerCase();
  
  if (
    interp.includes("normal") ||
    interp.includes("mild") ||
    interp.includes("stage 1") ||
    interp.includes("stage 2")
  ) {
    badgeVariant = "secondary";
  } else if (
    interp.includes("severe") ||
    interp.includes("stage 4") ||
    interp.includes("stage 5") ||
    interp.includes("coma") ||
    interp.includes("immediate") ||
    interp.includes("low ")
  ) {
    badgeVariant = "destructive";
  } else if (interp.includes("moderate") || interp.includes("stage 3")) {
    badgeVariant = "outline";
  }

  return (
    <>
      <Separator />
      <div className="bg-primary/5 p-4 rounded-lg space-y-3">
        <div className="flex items-baseline justify-between">
          <span className="text-sm font-medium text-muted-foreground">Result</span>
          <div className="text-right">
            <span className="text-2xl font-bold font-mono">{result.value}</span>
            <span className="text-sm font-medium text-muted-foreground ml-2">
              {result.unit}
            </span>
          </div>
        </div>
        {result.interpretation && (
          <div>
            <Badge variant={badgeVariant} className="text-xs">
              {result.interpretation}
            </Badge>
          </div>
        )}
      </div>
    </>
  );
}
