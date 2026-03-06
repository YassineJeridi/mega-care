import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useMedicalRecord() {
  return useQuery({
    queryKey: [api.medicalRecords.get.path],
    queryFn: async () => {
      const res = await fetch(api.medicalRecords.get.path, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch medical record");
      return res.json();
    },
  });
}

export function useUpdateMedicalRecord() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch(api.medicalRecords.update.path, {
        method: api.medicalRecords.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to update record");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.medicalRecords.get.path] });
      toast({ title: "Saved", description: "Medical record updated successfully." });
    }
  });
}
