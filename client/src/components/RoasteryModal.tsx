import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Store } from "lucide-react";
import type { Roastery } from "@shared/schema";
import { useCreateRoastery, useUpdateRoastery } from "@/hooks/use-roasteries";

export function RoasteryModal({ 
  isOpen, 
  onClose, 
  roastery = null 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  roastery?: Roastery | null;
}) {
  const createMutation = useCreateRoastery();
  const updateMutation = useUpdateRoastery();
  
  const [name, setName] = useState("");

  useEffect(() => {
    if (isOpen) {
      setName(roastery?.name || "");
    }
  }, [isOpen, roastery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (roastery) {
      updateMutation.mutate({ id: roastery.id, name }, { onSuccess: onClose });
    } else {
      createMutation.mutate({ name }, { onSuccess: onClose });
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-card w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-border/50 flex flex-col"
          >
            <div className="bg-muted/30 px-6 py-5 border-b border-border/50 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                  <Store className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-serif font-bold">
                  {roastery ? "Rösterei bearbeiten" : "Neue Rösterei"}
                </h2>
              </div>
              <button 
                onClick={onClose}
                className="p-2 text-muted-foreground hover:bg-muted hover:text-foreground rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6">
              <div className="mb-8">
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Name der Rösterei
                </label>
                <input 
                  autoFocus
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="z.B. Flying Roasters"
                  className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
                  required
                />
              </div>
              
              <div className="flex gap-3">
                <button 
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 px-4 bg-muted hover:bg-muted/80 text-foreground font-semibold rounded-xl transition-colors"
                >
                  Abbrechen
                </button>
                <button 
                  type="submit"
                  disabled={isPending || !name.trim()}
                  className="flex-1 py-3 px-4 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl transition-all shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isPending ? "Speichern..." : "Speichern"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
