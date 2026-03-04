import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import type { InsertSnapshot } from "@shared/schema";

export function useSnapshots() {
  return useQuery({
    queryKey: [api.snapshots.list.path],
    queryFn: async () => {
      const res = await fetch(api.snapshots.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch snapshots");
      return api.snapshots.list.responses[200].parse(await res.json());
    },
  });
}

export function useSnapshot(id: number) {
  return useQuery({
    queryKey: [api.snapshots.get.path, id],
    enabled: !!id,
    queryFn: async () => {
      const url = buildUrl(api.snapshots.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch snapshot");
      return api.snapshots.get.responses[200].parse(await res.json());
    },
  });
}

export function useCreateSnapshot() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertSnapshot) => {
      const res = await fetch(api.snapshots.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.snapshots.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to create snapshot");
      }
      return api.snapshots.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.snapshots.list.path] });
      toast({
        title: "Snapshot Saved",
        description: "Your playground state has been saved successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useDeleteSnapshot() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.snapshots.delete.path, { id });
      const res = await fetch(url, { 
        method: "DELETE",
        credentials: "include" 
      });
      
      if (!res.ok) {
        if (res.status === 404) throw new Error("Snapshot not found");
        throw new Error("Failed to delete snapshot");
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.snapshots.list.path] });
      toast({
        title: "Snapshot Deleted",
        description: "The snapshot has been removed.",
      });
    },
  });
}
