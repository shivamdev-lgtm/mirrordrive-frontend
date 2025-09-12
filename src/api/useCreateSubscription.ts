import { AxiosInstance } from "axios";
import { useAxiosAuth } from "./client";
import { useMutation } from "@tanstack/react-query";
import { PGVendors } from "@/models/Plan";

interface CreateSubscriptionResponse {
  payment_request_id: string;
  payment_url: string;
  pg_vendor: PGVendors;
}

export const createSubscription = async (
  planId: string,
  axios: AxiosInstance
): Promise<CreateSubscriptionResponse> => {
  const res = await axios.post("/subscription", { plan_id: planId });

  return res.data;
};

export const useCreateSubscription = () => {
  const privateAxios = useAxiosAuth();

  return useMutation({
    mutationFn: (planId: string) => createSubscription(planId, privateAxios),
  });
};
