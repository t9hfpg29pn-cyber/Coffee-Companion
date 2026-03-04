import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Coffee as CoffeeIcon } from "lucide-react";
import type { Coffee } from "@shared/schema";
import { useCreateCoffee, useUpdateCoffee } from "@/hooks/use-coffees";

function PillSelector({ 
  value, 
  onChange, 
  minLabel, 
  maxLabel 
}: { 
  value: number; 
  onChange: (v: number) => void; 
  minLabel: string; 
  maxLabel: string; 
}) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-xs text-muted-foreground uppercase tracking-wide font-medium">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => onChange(num)}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              value === num 
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/25" 
                : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground border border-transparent hover:border-border"
            }`}
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );
}

export function CoffeeModal({ 
  isOpen, 
  onClose, 
  roasteryId,
  coffee = null 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  roasteryId: number;
  coffee?: Coffee | null;
}) {
  const createMutation = useCreateCoffee(roasteryId);
  const updateMutation = useUpdateCoffee(roasteryId);
  
  const [formData, setFormData] = useState({
    name: "",
    userRating: 5,
    wifeRating: 5,
    grindDegree: 3,
    aromaProfile: 3,
    aromaDescription: "",
    otherNotes: "",
    pricePerKg: "",
  });

  useEffect(() => {
    if (isOpen) {
      if (coffee) {
        setFormData({
          name: coffee.name || "",
          userRating: coffee.userRating ?? 5,
          wifeRating: coffee.wifeRating ?? 5,
          grindDegree: coffee.grindDegree ?? 3,
          aromaProfile: coffee.aromaProfile ?? 3,
          aromaDescription: coffee.aromaDescription || "",
          otherNotes: coffee.otherNotes || "",
          pricePerKg: coffee.pricePerKg || "",
        });
      } else {
        setFormData({
          name: "",
          userRating: 5,
          wifeRating: 5,
          grindDegree: 3,
          aromaProfile: 3,
          aromaDescription: "",
          otherNotes: "",
          pricePerKg: "",
        });
      }
    }
  }, [isOpen, coffee]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    const payload = {
      roasteryId,
      name: formData.name,
      userRating: formData.userRating,
      wifeRating: formData.wifeRating,
      grindDegree: formData.grindDegree,
      aromaProfile: formData.aromaProfile,
      aromaDescription: formData.aromaDescription,
      otherNotes: formData.otherNotes,
      pricePerKg: formData.pricePerKg,
    };

    if (coffee) {
      updateMutation.mutate({ id: coffee.id, ...payload }, { onSuccess: onClose });
    } else {
      createMutation.mutate(payload, { onSuccess: onClose });
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="absolute inset-0 bg-foreground/30 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-card w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden border border-border/50 flex flex-col max-h-[90vh]"
          >
            <div className="bg-muted/30 px-6 py-5 border-b border-border/50 flex justify-between items-center sticky top-0 z-10 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                  <CoffeeIcon className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-serif font-bold">
                  {coffee ? "Kaffee bearbeiten" : "Neuer Kaffee"}
                </h2>
              </div>
              <button 
                onClick={onClose}
                className="p-2 text-muted-foreground hover:bg-muted hover:text-foreground rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 scrollbar-hide">
              <form id="coffee-form" onSubmit={handleSubmit} className="space-y-8">
                
                {/* Basic Info */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Name des Kaffees</label>
                    <input 
                      autoFocus
                      type="text"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      placeholder="z.B. Yirgacheffe Filter"
                      className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Preis je Kilogramm</label>
                    <input 
                      type="text"
                      value={formData.pricePerKg}
                      onChange={e => setFormData({...formData, pricePerKg: e.target.value})}
                      placeholder="z.B. 34,90 €"
                      className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
                    />
                  </div>
                </div>

                {/* Ratings */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-muted/20 p-5 rounded-2xl border border-border/50">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-bold text-foreground">Mein Rating</label>
                      <span className="text-2xl font-serif text-primary">{formData.userRating}</span>
                    </div>
                    <input 
                      type="range" min="0" max="10" step="1"
                      value={formData.userRating} 
                      onChange={e => setFormData({...formData, userRating: parseInt(e.target.value)})}
                      className="w-full bg-muted accent-primary"
                    />
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-bold text-foreground">Frau Rating</label>
                      <span className="text-2xl font-serif text-accent">{formData.wifeRating}</span>
                    </div>
                    <input 
                      type="range" min="0" max="10" step="1"
                      value={formData.wifeRating} 
                      onChange={e => setFormData({...formData, wifeRating: parseInt(e.target.value)})}
                      className="w-full bg-muted accent-primary"
                    />
                  </div>
                </div>

                {/* Properties */}
                <div className="space-y-6">
                  <PillSelector 
                    value={formData.grindDegree} 
                    onChange={v => setFormData({...formData, grindDegree: v})}
                    minLabel="Fein (1)" maxLabel="Grob (5)"
                  />
                  <PillSelector 
                    value={formData.aromaProfile} 
                    onChange={v => setFormData({...formData, aromaProfile: v})}
                    minLabel="Bitter (1)" maxLabel="Fruchtig (5)"
                  />
                </div>

                {/* Textareas */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Aroma Beschreibung</label>
                    <textarea 
                      value={formData.aromaDescription}
                      onChange={e => setFormData({...formData, aromaDescription: e.target.value})}
                      placeholder="Wie riecht und schmeckt er?"
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Sonstiges</label>
                    <textarea 
                      value={formData.otherNotes}
                      onChange={e => setFormData({...formData, otherNotes: e.target.value})}
                      placeholder="Zubereitungsmethode, Besonderheiten..."
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all resize-none"
                    />
                  </div>
                </div>

              </form>
            </div>

            <div className="bg-card p-6 border-t border-border/50 flex gap-3 sticky bottom-0">
              <button 
                type="button"
                onClick={onClose}
                className="flex-1 py-3 px-4 bg-muted hover:bg-muted/80 text-foreground font-semibold rounded-xl transition-colors"
              >
                Abbrechen
              </button>
              <button 
                form="coffee-form"
                type="submit"
                disabled={isPending || !formData.name.trim()}
                className="flex-1 py-3 px-4 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl transition-all shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isPending ? "Speichern..." : "Speichern"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
