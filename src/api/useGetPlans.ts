import { IPlan, Plan } from "@/models/Plan";
import { publicClient } from "./client";
import { useQuery } from "@tanstack/react-query";

interface GetAllPlansResponse {
  data: { plans: Plan[] };
}

export const fetchGetAllPlans = async (): Promise<GetAllPlansResponse> => {
  const res = await publicClient.get<IPlan[]>("/plans");

  return {
    data: {
      plans: res.data.map((plan: IPlan) => new Plan(plan)),
    },
  };
};

export const useGetPlans = () => {
  return useQuery({
    queryFn: fetchGetAllPlans,
    queryKey: ["plans"],
    staleTime: 1000 * 60 * 30, // 30 minutes
  });
};
