# MBBS Medical Reference App

A comprehensive medical reference application for MBBS students featuring a drug dose calculator and essential clinical calculators.

## Features

### 🔬 Drug Dose Calculator
- **Search & Browse**: Search drugs by name or browse by category (Antibiotic, Analgesic, Cardiovascular, Respiratory, GI, CNS, Endocrine, Emergency, Pediatric)
- **Detailed Drug Information**:
  - Generic name and brand names
  - Indications for use
  - Adult and pediatric doses (Oral, IV, IM)
  - Maximum daily dose warnings
  - Contraindications
  - Renal and hepatic dose adjustments
- **Patient-Specific Dose Calculator**: Calculate adjusted doses based on:
  - Patient weight (kg)
  - Patient age (years)
  - Renal function (creatinine clearance)

### 🧮 Clinical Calculators
All calculators include instant results with clinical interpretations:

1. **BMI Calculator** - Body Mass Index with weight classification
2. **BSA Calculator** - Body Surface Area (Mosteller formula)
3. **Creatinine Clearance** - Cockcroft-Gault formula
4. **GFR (MDRD)** - Glomerular Filtration Rate using MDRD equation
5. **GFR (CKD-EPI)** - More accurate GFR using CKD-EPI equation
6. **Glasgow Coma Scale** - Consciousness level assessment
7. **APGAR Score** - Newborn assessment
8. **Anion Gap** - Acid-base disorder evaluation
9. **Corrected Calcium** - Calcium corrected for albumin
10. **FENa** - Fractional Excretion of Sodium (acute kidney injury evaluation)
11. **Serum Osmolality** - Calculated serum osmolality

## Design Features

### Medical-Grade UI
- **Typography**: IBM Plex Sans for UI, IBM Plex Mono for precise medical values
- **Color Coding**: 
  - Deep teal primary (medical professionalism)
  - Category-specific colors for drug classifications
  - Warning amber for cautions
  - Clinical red for contraindications
  - Sage green for normal ranges
- **Visual Hierarchy**: Structured cards with category-colored borders for rapid scanning
- **Responsive Design**: Optimized for mobile use during clinical rounds

### User Experience
- Mobile-first responsive design
- Light and dark mode support
- Offline-capable (PWA ready)
- Fast loading with no unnecessary animations
- Clear visual hierarchy for quick information access
- Warning banners to verify doses with hospital protocols

## Technical Stack

- **Framework**: React 19 + TypeScript
- **Routing**: TanStack Router
- **State Management**: TanStack React Query
- **UI Components**: shadcn/ui (Radix primitives)
- **Styling**: Tailwind CSS with OKLCH color space
- **Backend**: Motoko canisters on Internet Computer
- **Icons**: Lucide React

## Safety Notice

⚠️ **Always verify doses with current hospital protocols**

This application is a reference tool and should not replace clinical judgment or institutional guidelines. All calculations and dosing information should be verified with current hospital protocols and authoritative medical references.

## Usage

### Drug Calculator
1. Navigate to "Drug Calculator" from the home page
2. Search for a drug or browse by category
3. Select a drug to view detailed information
4. Use the Dose Calculator tab to calculate patient-specific doses

### Clinical Calculators
1. Navigate to "Clinical Calculators" from the home page
2. Enter patient parameters in any calculator
3. Click "Calculate" to see results with clinical interpretation
4. Results include reference ranges and severity classifications

## Development

```bash
# Install dependencies
pnpm install

# Run type check
pnpm --filter '@caffeine/template-frontend' typescript-check

# Run linter
pnpm --filter '@caffeine/template-frontend' lint

# Build
pnpm --filter '@caffeine/template-frontend' build
```

## Color System

The app uses OKLCH color space for consistent, perceptually uniform colors across light and dark modes:

- **Primary**: Medical teal (professional, trustworthy)
- **Warning**: Warm amber (dose warnings)
- **Destructive**: Clinical red (contraindications)
- **Success/Accent**: Sage green (normal ranges)
- **Category Colors**: Unique hues for each drug category

## Browser Support

- Modern browsers with ES2020+ support
- Responsive breakpoints: mobile (default), sm: 640px, md: 768px, lg: 1024px, xl: 1280px

---

Built with ❤️ using [caffeine.ai](https://caffeine.ai)
