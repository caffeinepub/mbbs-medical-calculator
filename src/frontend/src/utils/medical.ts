import { DrugCategory } from "../backend.d";

export const DRUG_CATEGORY_LABELS: Record<DrugCategory, string> = {
  [DrugCategory.antibiotic]: "Antibiotic",
  [DrugCategory.analgesic]: "Analgesic",
  [DrugCategory.cardiovascular]: "Cardiovascular",
  [DrugCategory.respiratory]: "Respiratory",
  [DrugCategory.gi]: "GI/Gastro",
  [DrugCategory.cns]: "CNS",
  [DrugCategory.endocrine]: "Endocrine",
  [DrugCategory.emergency]: "Emergency",
  [DrugCategory.pediatric]: "Pediatric",
};

export const DRUG_CATEGORY_COLORS: Record<DrugCategory, string> = {
  [DrugCategory.antibiotic]: "category-antibiotic",
  [DrugCategory.analgesic]: "category-analgesic",
  [DrugCategory.cardiovascular]: "category-cardiovascular",
  [DrugCategory.respiratory]: "category-respiratory",
  [DrugCategory.gi]: "category-gi",
  [DrugCategory.cns]: "category-cns",
  [DrugCategory.endocrine]: "category-endocrine",
  [DrugCategory.emergency]: "category-emergency",
  [DrugCategory.pediatric]: "category-pediatric",
};

export function getCategoryColor(category: DrugCategory): string {
  return DRUG_CATEGORY_COLORS[category];
}

export function getCategoryLabel(category: DrugCategory): string {
  return DRUG_CATEGORY_LABELS[category];
}

// Frontend calculator implementations for those not in backend
export interface CalculatorResult {
  value: number;
  unit: string;
  interpretation: string;
}

export function calculateCreatinineClearance(
  age: number,
  weight: number,
  serumCreatinine: number,
  sex: "male" | "female"
): CalculatorResult {
  // Cockcroft-Gault formula
  const multiplier = sex === "male" ? 1 : 0.85;
  const value = ((140 - age) * weight * multiplier) / (72 * serumCreatinine);

  let interpretation = "";
  if (value < 30) {
    interpretation = "Severe impairment (Stage 4-5 CKD)";
  } else if (value < 60) {
    interpretation = "Moderate impairment (Stage 3 CKD)";
  } else if (value < 90) {
    interpretation = "Mild impairment (Stage 2 CKD)";
  } else {
    interpretation = "Normal kidney function";
  }

  return {
    value: Math.round(value * 10) / 10,
    unit: "mL/min",
    interpretation,
  };
}

export function calculateGlasgowComaScale(
  eye: number,
  verbal: number,
  motor: number
): CalculatorResult {
  const value = eye + verbal + motor;

  let interpretation = "";
  if (value <= 8) {
    interpretation = "Severe (Coma)";
  } else if (value <= 12) {
    interpretation = "Moderate";
  } else if (value <= 15) {
    interpretation = "Mild";
  }

  return {
    value,
    unit: "points",
    interpretation,
  };
}

export function calculateApgar(
  heartRate: number,
  respEffort: number,
  muscleTone: number,
  reflex: number,
  color: number
): CalculatorResult {
  const value = heartRate + respEffort + muscleTone + reflex + color;

  let interpretation = "";
  if (value >= 7) {
    interpretation = "Normal";
  } else if (value >= 4) {
    interpretation = "Moderately abnormal";
  } else {
    interpretation = "Low - immediate intervention needed";
  }

  return {
    value,
    unit: "points",
    interpretation,
  };
}

export function calculateCorrectedCalcium(
  totalCalcium: number,
  albumin: number
): CalculatorResult {
  const value = totalCalcium + 0.8 * (4.0 - albumin);

  let interpretation = "";
  if (value < 8.5) {
    interpretation = "Hypocalcemia";
  } else if (value > 10.5) {
    interpretation = "Hypercalcemia";
  } else {
    interpretation = "Normal range";
  }

  return {
    value: Math.round(value * 100) / 100,
    unit: "mg/dL",
    interpretation,
  };
}

export function calculateFENa(
  urineNa: number,
  plasmaNa: number,
  urineCr: number,
  plasmaCr: number
): CalculatorResult {
  const value = ((urineNa * plasmaCr) / (plasmaNa * urineCr)) * 100;

  let interpretation = "";
  if (value < 1) {
    interpretation = "Pre-renal azotemia";
  } else if (value > 2) {
    interpretation = "Acute tubular necrosis";
  } else {
    interpretation = "Indeterminate";
  }

  return {
    value: Math.round(value * 100) / 100,
    unit: "%",
    interpretation,
  };
}

export function calculateSerumOsmolality(
  sodium: number,
  glucose: number,
  bun: number
): CalculatorResult {
  const value = 2 * sodium + glucose / 18 + bun / 2.8;

  let interpretation = "";
  if (value < 275) {
    interpretation = "Low osmolality";
  } else if (value > 295) {
    interpretation = "High osmolality";
  } else {
    interpretation = "Normal range";
  }

  return {
    value: Math.round(value * 10) / 10,
    unit: "mOsm/kg",
    interpretation,
  };
}

export function calculateGFR_MDRD(
  age: number,
  sex: "male" | "female",
  race: "black" | "other",
  serumCreatinine: number
): CalculatorResult {
  const sexMultiplier = sex === "female" ? 0.742 : 1;
  const raceMultiplier = race === "black" ? 1.212 : 1;
  
  const value =
    175 *
    Math.pow(serumCreatinine, -1.154) *
    Math.pow(age, -0.203) *
    sexMultiplier *
    raceMultiplier;

  let interpretation = "";
  if (value < 15) {
    interpretation = "Stage 5 CKD (Kidney failure)";
  } else if (value < 30) {
    interpretation = "Stage 4 CKD (Severe)";
  } else if (value < 60) {
    interpretation = "Stage 3 CKD (Moderate)";
  } else if (value < 90) {
    interpretation = "Stage 2 CKD (Mild)";
  } else {
    interpretation = "Normal kidney function";
  }

  return {
    value: Math.round(value * 10) / 10,
    unit: "mL/min/1.73m²",
    interpretation,
  };
}

export function calculateGFR_CKD_EPI(
  age: number,
  sex: "male" | "female",
  race: "black" | "other",
  serumCreatinine: number
): CalculatorResult {
  const kappa = sex === "female" ? 0.7 : 0.9;
  const alpha = sex === "female" ? -0.329 : -0.411;
  const min = Math.min(serumCreatinine / kappa, 1);
  const max = Math.max(serumCreatinine / kappa, 1);
  const sexMultiplier = sex === "female" ? 1.018 : 1;
  const raceMultiplier = race === "black" ? 1.159 : 1;

  const value =
    141 *
    Math.pow(min, alpha) *
    Math.pow(max, -1.209) *
    Math.pow(0.993, age) *
    sexMultiplier *
    raceMultiplier;

  let interpretation = "";
  if (value < 15) {
    interpretation = "Stage 5 CKD (Kidney failure)";
  } else if (value < 30) {
    interpretation = "Stage 4 CKD (Severe)";
  } else if (value < 60) {
    interpretation = "Stage 3 CKD (Moderate)";
  } else if (value < 90) {
    interpretation = "Stage 2 CKD (Mild)";
  } else {
    interpretation = "Normal kidney function";
  }

  return {
    value: Math.round(value * 10) / 10,
    unit: "mL/min/1.73m²",
    interpretation,
  };
}
