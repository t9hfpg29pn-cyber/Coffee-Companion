import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { InsertRoastery, Roastery } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export function useRoasteries() {
  return useQuery({
    queryKey: [api.roasteries.list.path],
    queryFn: async () => {
      const res = await fetch(api.roasteries.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      return api.roasteries.list.responses[200].parse(data);
    }
  });
}

export function useRoastery(id: number) {
  return useQuery({
    queryKey: [api.roasteries.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.roasteries.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      return api.roasteries.get.responses[200].parse(data);
    },
    enabled: !!id
  });
}

export function useCreateRoastery() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: InsertRoastery) => {
      const res = await fetch(api.roasteries.create.path, {
        method: api.roasteries.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include"
      });
      if (!res.ok) throw new Error("Fehler beim Erstellen der Rösterei");
      const json = await res.json();
      return api.roasteries.create.responses[201].parse(json);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.roasteries.list.path] });
      toast({ title: "Gespeichert", description: "Rösterei wurde erfolgreich hinzugefügt." });
    },
    onError: () => {
      toast({ variant: "destructive", title: "Fehler", description: "Konnte Rösterei nicht speichern." });
    }
  });
}

export function useUpdateRoastery() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ id, ...data }: { id: number } & Partial<InsertRoastery>) => {
      const url = buildUrl(api.roasteries.update.path, { id });
      const res = await fetch(url, {
        method: api.roasteries.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include"
      });
      if (!res.ok) throw new Error("Fehler beim Aktualisieren");
      const json = await res.json();
      return api.roasteries.update.responses[200].parse(json);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.roasteries.list.path] });
      toast({ title: "Aktualisiert", description: "Änderungen wurden gespeichert." });
    },
    onError: () => {
      toast({ variant: "destructive", title: "Fehler", description: "Konnte Änderungen nicht speichern." });
    }
  });
}

export function useDeleteRoastery() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.roasteries.delete.path, { id });
      const res = await fetch(url, { method: api.roasteries.delete.method, credentials: "include" });
      if (!res.ok) throw new Error("Fehler beim Löschen");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.roasteries.list.path] });
      toast({ title: "Gelöscht", description: "Rösterei wurde entfernt." });
    },
    onError: () => {
      toast({ variant: "destructive", title: "Fehler", description: "Rösterei konnte nicht gelöscht werden." });
    }
  });
}
