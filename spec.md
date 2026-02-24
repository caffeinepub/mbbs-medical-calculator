# MBBS Medical Reference & Calculator App

## Current State

This is a new project with default Caffeine boilerplate structure. No custom features exist yet.

## Requested Changes (Diff)

### Add

**Drug Dose Calculator:**
- Comprehensive drug database covering commonly used medications in MBBS curriculum and clinical practice
- Drug categories: Antibiotics, Analgesics, Cardiovascular, Respiratory, GI, CNS, Endocrine, Emergency drugs, Pediatric medications
- Each drug entry includes:
  - Generic and brand names
  - Standard adult dosing (oral, IV, IM where applicable)
  - Pediatric dosing (weight-based and age-based)
  - Maximum daily doses
  - Renal/hepatic dose adjustments
  - Contraindications and warnings
  - Common indications
- Search and filter functionality by drug name or category
- Dose calculation based on patient weight, age, and renal function

**Clinical Calculators:**
- BMI (Body Mass Index) Calculator
- BSA (Body Surface Area) Calculator - Mosteller formula
- GFR (Glomerular Filtration Rate) - MDRD and CKD-EPI equations
- Creatinine Clearance - Cockcroft-Gault formula
- GCS (Glasgow Coma Scale)
- APGAR Score (for neonates)
- Corrected Calcium Calculator
- Anion Gap Calculator
- Fractional Sodium Excretion (FENa)
- Serum Osmolality Calculator
- CURB-65 Score (pneumonia severity)
- CHA2DS2-VASc Score (stroke risk in AF)
- Wells Score (DVT and PE risk)
- MELD Score (liver disease severity)
- Child-Pugh Score (cirrhosis severity)

### Modify

None (new project).

### Remove

None (new project).

## Implementation Plan

**Backend:**
- Create drug database with CRUD operations
- Implement pre-populated drug data for 100+ common medications organized by therapeutic categories
- Build calculation endpoints for dose calculations based on patient parameters
- Store calculator formulas and reference ranges

**Frontend:**
- Home page with quick access to Drug Calculator and Clinical Calculators
- Drug Calculator page:
  - Search bar with autocomplete
  - Category filters (expandable/collapsible sections)
  - Drug detail cards with dosing information
  - Dose calculator form (patient weight, age, indication)
  - Results display with warnings
- Clinical Calculators page:
  - Grid/list of all available calculators
  - Individual calculator components with input forms
  - Real-time calculation results
  - Reference ranges and interpretation guidance
- Responsive, mobile-friendly design (students access on phones during clinical rounds)
- Clean, professional medical UI with clear typography

## UX Notes

- **Target audience:** Medical students (MBBS) who need quick, reliable reference during studies and clinical rotations
- **Primary use cases:** Quick drug dose lookups during ward rounds, clinical calculator access during case discussions
- **Design priority:** Speed and clarity over visual flair. Information must be scannable and accurate.
- **Navigation:** Simple tab or sidebar navigation between Drug Calculator and Clinical Calculators sections
- **Search:** Fast, forgiving search (partial matches, common misspellings)
- **Mobile-first:** Most students will use this on phones during hospital rotations
- **Offline considerations:** All drug data should load quickly (no lazy loading of critical data)
- **Safety:** Clear warnings for contraindications, dose limits, and "always verify with current protocols" disclaimer
