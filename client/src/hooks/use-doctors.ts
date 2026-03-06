import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useDoctors() {
  return useQuery({
    queryKey: [api.doctors.list.path],
    queryFn: async () => {
      const res = await fetch(api.doctors.list.path);
      if (!res.ok) throw new Error("Failed to fetch doctors");
      return res.json();
    },
  });
}
