import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Drug {
    hepaticAdjustment?: DoseAdjustment;
    pediatricDoses: Array<Dose>;
    brandNames: Array<string>;
    indications: Array<string>;
    renalAdjustment?: DoseAdjustment;
    contraindications: Array<string>;
    genericName: string;
    category: DrugCategory;
    maxDailyDose: number;
    adultDoses: Array<Dose>;
}
export interface CalculatorResult {
    value: number;
    unit: string;
    interpretation: string;
}
export interface DoseAdjustment {
    description: string;
    factor: number;
}
export interface Dose {
    form: DoseForm;
    unit: string;
    frequency: string;
    amount: number;
}
export enum CalculatorType {
    bmi = "bmi",
    bsa = "bsa",
    apgar = "apgar",
    gfr_mdrd = "gfr_mdrd",
    corrected_calcium = "corrected_calcium",
    fena = "fena",
    gfr_ckd_epi = "gfr_ckd_epi",
    glasgow_coma_scale = "glasgow_coma_scale",
    serum_osmolality = "serum_osmolality",
    anion_gap = "anion_gap",
    creatinine_clearance = "creatinine_clearance"
}
export enum DoseForm {
    im = "im",
    iv = "iv",
    oral = "oral"
}
export enum DrugCategory {
    gi = "gi",
    cns = "cns",
    analgesic = "analgesic",
    cardiovascular = "cardiovascular",
    emergency = "emergency",
    pediatric = "pediatric",
    antibiotic = "antibiotic",
    endocrine = "endocrine",
    respiratory = "respiratory"
}
export interface backendInterface {
    addDrug(drug: Drug): Promise<void>;
    calculateAnionGap(na: number, cl: number, hco3: number): Promise<CalculatorResult>;
    calculateBMI(weight: number, height: number): Promise<CalculatorResult>;
    calculateBSA(weight: number, height: number): Promise<CalculatorResult>;
    calculateDose(name: string, weight: number, age: bigint, renalFunction: number): Promise<Dose>;
    getAllCalculatorTypes(): Promise<Array<CalculatorType>>;
    getDrugByName(name: string): Promise<Drug | null>;
    getDrugsByCategory(category: DrugCategory): Promise<Array<Drug>>;
    listAllDrugs(page: bigint, pageSize: bigint): Promise<Array<Drug>>;
    listDrugsByCategory(category: DrugCategory, page: bigint, pageSize: bigint): Promise<Array<Drug>>;
    searchDrugs(search: string): Promise<Array<Drug>>;
}
