import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";
import type { Drug, DrugCategory, Dose, CalculatorResult, CalculatorType } from "../backend.d";

// Drug queries
export function useSearchDrugs(searchTerm: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Drug[]>({
    queryKey: ["drugs", "search", searchTerm],
    queryFn: async () => {
      if (!actor) return [];
      return actor.searchDrugs(searchTerm);
    },
    enabled: !!actor && !isFetching && searchTerm.length > 0,
  });
}

export function useGetDrugsByCategory(category: DrugCategory | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Drug[]>({
    queryKey: ["drugs", "category", category],
    queryFn: async () => {
      if (!actor || !category) return [];
      return actor.getDrugsByCategory(category);
    },
    enabled: !!actor && !isFetching && !!category,
  });
}

export function useGetDrugByName(name: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Drug | null>({
    queryKey: ["drug", name],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getDrugByName(name);
    },
    enabled: !!actor && !isFetching && name.length > 0,
  });
}

export function useListAllDrugs(page: number = 0, pageSize: number = 20) {
  const { actor, isFetching } = useActor();
  return useQuery<Drug[]>({
    queryKey: ["drugs", "list", page, pageSize],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAllDrugs(BigInt(page), BigInt(pageSize));
    },
    enabled: !!actor && !isFetching,
  });
}

// Dose calculation
export function useCalculateDose() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      drugName,
      weight,
      age,
      renalFunction,
    }: {
      drugName: string;
      weight: number;
      age: number;
      renalFunction: number;
    }) => {
      if (!actor) throw new Error("Actor not initialized");
      return actor.calculateDose(drugName, weight, BigInt(age), renalFunction);
    },
  });
}

// Calculator queries
export function useCalculateBMI(weight: number | null, height: number | null) {
  const { actor, isFetching } = useActor();
  return useQuery<CalculatorResult>({
    queryKey: ["calculator", "bmi", weight, height],
    queryFn: async () => {
      if (!actor || weight === null || height === null) {
        return { value: 0, unit: "", interpretation: "" };
      }
      return actor.calculateBMI(weight, height);
    },
    enabled: !!actor && !isFetching && weight !== null && height !== null && weight > 0 && height > 0,
  });
}

export function useCalculateBSA(weight: number | null, height: number | null) {
  const { actor, isFetching } = useActor();
  return useQuery<CalculatorResult>({
    queryKey: ["calculator", "bsa", weight, height],
    queryFn: async () => {
      if (!actor || weight === null || height === null) {
        return { value: 0, unit: "", interpretation: "" };
      }
      return actor.calculateBSA(weight, height);
    },
    enabled: !!actor && !isFetching && weight !== null && height !== null && weight > 0 && height > 0,
  });
}

export function useCalculateAnionGap(na: number | null, cl: number | null, hco3: number | null) {
  const { actor, isFetching } = useActor();
  return useQuery<CalculatorResult>({
    queryKey: ["calculator", "anion-gap", na, cl, hco3],
    queryFn: async () => {
      if (!actor || na === null || cl === null || hco3 === null) {
        return { value: 0, unit: "", interpretation: "" };
      }
      return actor.calculateAnionGap(na, cl, hco3);
    },
    enabled: !!actor && !isFetching && na !== null && cl !== null && hco3 !== null,
  });
}

export function useGetAllCalculatorTypes() {
  const { actor, isFetching } = useActor();
  return useQuery<CalculatorType[]>({
    queryKey: ["calculators", "types"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCalculatorTypes();
    },
    enabled: !!actor && !isFetching,
  });
}
