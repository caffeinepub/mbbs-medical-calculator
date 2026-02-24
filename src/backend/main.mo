import Text "mo:core/Text";
import Order "mo:core/Order";
import Float "mo:core/Float";
import List "mo:core/List";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";

actor {
  type DrugCategory = {
    #antibiotic;
    #analgesic;
    #cardiovascular;
    #respiratory;
    #gi;
    #cns;
    #endocrine;
    #emergency;
    #pediatric;
  };

  type DoseForm = {
    #oral;
    #iv;
    #im;
  };

  type DoseAdjustment = {
    factor : Float;
    description : Text;
  };

  type Dose = {
    amount : Float;
    unit : Text;
    frequency : Text;
    form : DoseForm;
  };

  type Drug = {
    genericName : Text;
    brandNames : [Text];
    category : DrugCategory;
    adultDoses : [Dose];
    pediatricDoses : [Dose];
    maxDailyDose : Float;
    renalAdjustment : ?DoseAdjustment;
    hepaticAdjustment : ?DoseAdjustment;
    contraindications : [Text];
    indications : [Text];
  };

  type CalculatorType = {
    #bmi;
    #bsa;
    #gfr_mdrd;
    #gfr_ckd_epi;
    #creatinine_clearance;
    #glasgow_coma_scale;
    #apgar;
    #corrected_calcium;
    #anion_gap;
    #fena;
    #serum_osmolality;
  };

  type CalculatorResult = {
    value : Float;
    unit : Text;
    interpretation : Text;
  };

  module Drug {
    public func compare(d1 : Drug, d2 : Drug) : Order.Order {
      Text.compare(d1.genericName, d2.genericName);
    };
  };

  let drugs = Map.empty<Text, Drug>();

  public shared ({ caller }) func addDrug(drug : Drug) : async () {
    drugs.add(drug.genericName.toLower(), drug);
  };

  public query ({ caller }) func getDrugByName(name : Text) : async ?Drug {
    drugs.get(name.toLower());
  };

  public query ({ caller }) func getDrugsByCategory(category : DrugCategory) : async [Drug] {
    drugs.values().toArray().filter(
      func(drug) {
        drug.category == category;
      }
    );
  };

  public query ({ caller }) func searchDrugs(search : Text) : async [Drug] {
    let searchLower = search.toLower();
    drugs.values().toArray().filter(
      func(drug) {
        drug.genericName.toLower().contains(#text searchLower) or
        drug.brandNames.any(
          func(brand) { brand.toLower().contains(#text searchLower) }
        );
      }
    );
  };

  public shared ({ caller }) func calculateDose(
    name : Text,
    weight : Float,
    age : Nat,
    renalFunction : Float,
  ) : async Dose {
    let drug = switch (drugs.get(name.toLower())) {
      case (null) {
        Runtime.trap("Drug not found");
      };
      case (?drug) { drug };
    };

    let pediatric =
      if (age < 12) {
        drug.pediatricDoses;
      } else { drug.adultDoses };

    let dose = switch (pediatric.find(func(_) { true })) {
      case (null) {
        Runtime.trap("No suitable dose found");
      };
      case (?dose) { dose };
    };

    // Apply renal adjustment if necessary
    switch (drug.renalAdjustment) {
      case (null) { dose };
      case (?adjustment) {
        if (renalFunction < 60) {
          {
            dose with
            amount = dose.amount * adjustment.factor : Float;
            frequency = dose.frequency # " (adjusted for renal impairment)";
          };
        } else { dose };
      };
    };
  };

  public shared ({ caller }) func calculateBMI(weight : Float, height : Float) : async CalculatorResult {
    let bmi = weight / (height * height);
    {
      value = bmi;
      unit = "kg/m2";
      interpretation = interpretBMI(bmi);
    };
  };

  func interpretBMI(bmi : Float) : Text {
    if (bmi < 18.5) { "Underweight" }
    else if (bmi < 25.0) { "Normal" }
    else if (bmi < 30.0) { "Overweight" }
    else { "Obese" };
  };

  public shared ({ caller }) func calculateBSA(weight : Float, height : Float) : async CalculatorResult {
    let bsa = Float.sqrt((height * weight) / 3600.0);
    {
      value = bsa;
      unit = "m2";
      interpretation = "Normal adult range: 1.6 - 1.9 m2";
    };
  };

  public query ({ caller }) func getAllCalculatorTypes() : async [CalculatorType] {
    [
      #bmi,
      #bsa,
      #gfr_mdrd,
      #gfr_ckd_epi,
      #creatinine_clearance,
      #glasgow_coma_scale,
      #apgar,
      #corrected_calcium,
      #anion_gap,
      #fena,
      #serum_osmolality,
    ];
  };

  public query ({ caller }) func listDrugsByCategory(category : DrugCategory, page : Nat, pageSize : Nat) : async [Drug] {
    let filtered = drugs.values().toArray().filter(
      func(drug) {
        drug.category == category;
      }
    );

    filtered.sliceToArray(page * pageSize, pageSize);
  };

  public query ({ caller }) func listAllDrugs(page : Nat, pageSize : Nat) : async [Drug] {
    let allDrugs = drugs.values().toArray().sort();
    allDrugs.sliceToArray(page * pageSize, pageSize);
  };

  public shared ({ caller }) func calculateAnionGap(na : Float, cl : Float, hco3 : Float) : async CalculatorResult {
    let gap = na - (cl + hco3);
    let interpretation =
      if (gap < 12.0) { "Low anion gap (Normal: 12 (+-4) mEq/L)" }
      else if (gap <= 16.0) { "Normal anion gap (12 (+-4) mEq/L)" }
      else { "High anion gap (Normal: 12 (+-4) mEq/L)" };
    {
      value = gap;
      unit = "mEq/L";
      interpretation;
    };
  };

  func initializeDatabase() {
    let initialDrugs : [Drug] = [
      {
        genericName = "Paracetamol";
        brandNames = ["Tylenol", "Acetaminophen"];
        category = #analgesic;
        adultDoses = [
          { amount = 500; unit = "mg"; frequency = "4-6h"; form = #oral },
        ];
        pediatricDoses = [
          { amount = 15; unit = "mg/kg"; frequency = "4-6h"; form = #oral },
        ];
        maxDailyDose = 4000.0;
        renalAdjustment = ?{ factor = 0.75; description = "Reduce dose in severe impairment" };
        hepaticAdjustment = ?{ factor = 0.5; description = "Reduce dose in liver failure" };
        contraindications = ["Severe liver disease"];
        indications = ["Fever", "Pain"];
      },
      {
        genericName = "Amoxicillin";
        brandNames = ["Moxatag", "Amoxil"];
        category = #antibiotic;
        adultDoses = [
          { amount = 500; unit = "mg"; frequency = "8h"; form = #oral },
        ];
        pediatricDoses = [
          { amount = 20; unit = "mg/kg"; frequency = "8h"; form = #oral },
        ];
        maxDailyDose = 3000.0;
        renalAdjustment = null;
        hepaticAdjustment = null;
        contraindications = ["Penicillin allergy"];
        indications = ["Bacterial infections"];
      },
    ];

    for (drug in initialDrugs.values()) {
      drugs.add(drug.genericName.toLower(), drug);
    };
  };

  system func postupgrade() {
    initializeDatabase();
  };
};
