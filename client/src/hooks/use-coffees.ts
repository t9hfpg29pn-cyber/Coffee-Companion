import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { InsertCoffee, Coffee } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export function useCoffees(roasteryId: number) {
  return useQuery({
    queryKey: ['coffees', roasteryId],
    queryFn: async () => {
      const url = buildUrl(api.coffees.list.path, { roasteryId });
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      return api.coffees.list.responses[200].parse(data);
    },
    enabled: !!roasteryId
  });
}

export function useCreateCoffee(roasteryId: number) {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: InsertCoffee) => {
      const url = buildUrl(api.coffees.create.path, { roasteryId });
      const res = await fetch(url, {
        method: api.coffees.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include"
      });
      if (!res.ok) throw new Error("Fehler beim Erstellen des Kaffees");
      const json = await res.json();
      return api.coffees.create.responses[201].parse(json);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['coffees', roasteryId] });
      toast({ title: "Gespeichert", description: "Kaffee wurde erfolgreich hinzugefügt." });
    },
    onError: () => {
      toast({ variant: "destructive", title: "Fehler", description: "Konnte Kaffee nicht speichern." });
    }
  });
}

export function useUpdateCoffee(roasteryId: number) {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ id, ...data }: { id: number } & Partial<InsertCoffee>) => {
      const url = buildUrl(api.coffees.update.path, { id });
      const res = await fetch(url, {
        method: api.coffees.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include"
      });
      if (!res.ok) throw new Error("Fehler beim Aktualisieren");
      const json = await res.json();
      return api.coffees.update.responses[200].parse(json);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['coffees', roasteryId] });
      toast({ title: "Aktualisiert", description: "Änderungen wurden gespeichert." });
    },
    onError: () => {
      toast({ variant: "destructive", title: "Fehler", description: "Konnte Änderungen nicht speichern." });
    }
  });
}

export function useDeleteCoffee(roasteryId: number) {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.coffees.delete.path, { id });
      const res = await fetch(url, { method: api.coffees.delete.method, credentials: "include" });
      if (!res.ok) throw new Error("Fehler beim Löschen");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['coffees', roasteryId] });
      toast({ title: "Gelöscht", description: "Kaffee wurde entfernt." });
    },
    onError: () => {
      toast({ variant: "destructive", title: "Fehler", description: "Kaffee konnte nicht gelöscht werden." });
    }
  });
}
