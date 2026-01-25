import { getSingleId, loginUser } from "@/api/auth.api";
import { useMutation, useQuery } from "@tanstack/react-query";

export const useLogin = () => {
  return useMutation({
    mutationFn: loginUser,
  });
};

export const useGetById = (id: string | number) => {
  return useQuery({
    queryKey: ["LEARN", id],
    queryFn: () => getSingleId(id),
    
  });

};
