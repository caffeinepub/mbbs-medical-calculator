import { Link } from "@tanstack/react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pill, Calculator, Search, ArrowRight, AlertCircle } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate({ to: "/drugs", search: { q: searchQuery } });
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
          MBBS Medical Reference
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Comprehensive drug dose calculator and clinical calculators for medical students and healthcare professionals
        </p>

        {/* Quick Search */}
        <form onSubmit={handleSearch} className="max-w-xl mx-auto mb-8">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for a drug (e.g., Paracetamol, Amoxicillin)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 text-base"
              />
            </div>
            <Button type="submit" size="lg" className="h-12 px-6">
              Search
            </Button>
          </div>
        </form>

        {/* Warning Banner */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-warning/10 border border-warning/20 text-warning-foreground text-sm font-medium">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>Always verify doses with current hospital protocols</span>
        </div>
      </section>

      {/* Main Action Cards */}
      <section className="grid md:grid-cols-2 gap-6 mb-16">
        <Link to="/drugs">
          <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-primary">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Pill className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">Drug Dose Calculator</CardTitle>
              </div>
              <CardDescription className="text-base">
                Search drugs by name or category. View detailed dosing information, contraindications, and calculate patient-specific doses based on weight, age, and renal function.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-primary font-medium">
                <span>Browse Drug Database</span>
                <ArrowRight className="h-4 w-4" />
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link to="/calculators">
          <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-accent">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 rounded-lg bg-accent/10">
                  <Calculator className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-2xl">Clinical Calculators</CardTitle>
              </div>
              <CardDescription className="text-base">
                Essential medical calculators including BMI, BSA, GFR, Creatinine Clearance, GCS, APGAR, and more. Get instant results with clinical interpretations.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-accent font-medium">
                <span>Access Calculators</span>
                <ArrowRight className="h-4 w-4" />
              </div>
            </CardContent>
          </Card>
        </Link>
      </section>

      {/* Features Grid */}
      <section>
        <h2 className="text-2xl font-semibold mb-6 text-center">Key Features</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <FeatureCard
            title="Fast & Accurate"
            description="Instant calculations with clinically validated formulas used in medical practice worldwide."
          />
          <FeatureCard
            title="Mobile-Friendly"
            description="Optimized for quick access during rounds and clinical rotations on any device."
          />
          <FeatureCard
            title="Comprehensive"
            description="Covers essential drugs and calculators needed throughout MBBS training and beyond."
          />
          <FeatureCard
            title="Category-Based"
            description="Organized by drug classes and calculator types for intuitive navigation."
          />
          <FeatureCard
            title="Safety Focused"
            description="Highlights contraindications, max doses, and requires verification with protocols."
          />
          <FeatureCard
            title="Always Available"
            description="Offline-capable progressive web app for reliable access anytime, anywhere."
          />
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
