import { useState } from "react";
import { Layout } from "@/components/Layout";
import { useRoasteries, useDeleteRoastery } from "@/hooks/use-roasteries";
import { RoasteryCard } from "@/components/RoasteryCard";
import { RoasteryModal } from "@/components/RoasteryModal";
import { ConfirmModal } from "@/components/ConfirmModal";
import { Plus, Coffee } from "lucide-react";
import type { Roastery } from "@shared/schema";
import { motion } from "framer-motion";

export default function Home() {
  const { data: roasteries, isLoading } = useRoasteries();
  const deleteMutation = useDeleteRoastery();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingRoastery, setEditingRoastery] = useState<Roastery | null>(null);
  
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleEdit = (roastery: Roastery) => {
    setEditingRoastery(roastery);
    setModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingRoastery(null);
    setModalOpen(true);
  };

  const handleDeleteRequest = (id: number) => {
    setDeletingId(id);
    setConfirmOpen(true);
  };

  const confirmDelete = () => {
    if (deletingId) {
      deleteMutation.mutate(deletingId);
    }
  };

  return (
    <Layout>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
        <div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-2">Meine Röstereien</h1>
          <p className="text-muted-foreground text-lg">Verwalte deine Lieblingsröstereien und deren Kaffees.</p>
        </div>
        <button 
          onClick={handleAddNew}
          className="flex items-center gap-2 px-6 py-3.5 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-2xl shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 transition-all"
        >
          <Plus size={20} />
          <span>Neue Rösterei</span>
        </button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3].map(i => (
            <div key={i} className="bg-card h-48 rounded-2xl border border-border/50 animate-pulse" />
          ))}
        </div>
      ) : roasteries?.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-24 bg-card rounded-3xl border-2 border-dashed border-border/80"
        >
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
            <Coffee className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-serif font-bold text-foreground mb-3">Noch keine Röstereien</h2>
          <p className="text-muted-foreground max-w-sm mx-auto mb-8 text-lg">
            Füge deine erste Rösterei hinzu, um mit der Bewertung deiner Kaffees zu beginnen.
          </p>
          <button 
            onClick={handleAddNew}
            className="inline-flex items-center gap-2 px-6 py-3 bg-foreground hover:bg-foreground/90 text-background font-semibold rounded-xl shadow-lg transition-all"
          >
            <Plus size={20} />
            <span>Erste Rösterei anlegen</span>
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {roasteries?.map((roastery, i) => (
            <motion.div 
              key={roastery.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <RoasteryCard 
                roastery={roastery} 
                onEdit={() => handleEdit(roastery)}
                onDelete={() => handleDeleteRequest(roastery.id)}
              />
            </motion.div>
          ))}
        </div>
      )}

      <RoasteryModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        roastery={editingRoastery} 
      />

      <ConfirmModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={confirmDelete}
        title="Rösterei löschen?"
        message="Möchtest du diese Rösterei wirklich löschen? Alle zugehörigen Kaffees werden ebenfalls entfernt. Dies kann nicht rückgängig gemacht werden."
        confirmText="Unwiderruflich löschen"
      />
    </Layout>
  );
}
