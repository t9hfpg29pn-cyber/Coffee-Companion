import { useState } from "react";
import { useParams, Link } from "wouter";
import { Layout } from "@/components/Layout";
import { useRoastery } from "@/hooks/use-roasteries";
import { useCoffees, useDeleteCoffee } from "@/hooks/use-coffees";
import { CoffeeCard } from "@/components/CoffeeCard";
import { CoffeeModal } from "@/components/CoffeeModal";
import { ConfirmModal } from "@/components/ConfirmModal";
import { Plus, ChevronLeft, Store, Coffee as CoffeeIcon } from "lucide-react";
import type { Coffee } from "@shared/schema";
import { motion } from "framer-motion";

export default function RoasteryDetail() {
  const { id } = useParams();
  const roasteryId = Number(id);

  const { data: roastery, isLoading: loadingRoastery } = useRoastery(roasteryId);
  const { data: coffees, isLoading: loadingCoffees } = useCoffees(roasteryId);
  const deleteMutation = useDeleteCoffee(roasteryId);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCoffee, setEditingCoffee] = useState<Coffee | null>(null);
  
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  if (loadingRoastery) {
    return (
      <Layout>
        <div className="h-10 w-48 bg-muted animate-pulse rounded-lg mb-8" />
        <div className="h-16 w-96 bg-card border border-border/50 animate-pulse rounded-2xl mb-12" />
      </Layout>
    );
  }

  if (!roastery) {
    return (
      <Layout>
        <div className="text-center py-20">
          <h2 className="text-2xl font-serif font-bold text-foreground">Rösterei nicht gefunden</h2>
          <Link href="/" className="text-primary hover:underline mt-4 inline-block">Zurück zur Übersicht</Link>
        </div>
      </Layout>
    );
  }

  const handleEdit = (coffee: Coffee) => {
    setEditingCoffee(coffee);
    setModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingCoffee(null);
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
      <div className="mb-10">
        <Link href="/" className="inline-flex items-center text-sm font-semibold text-muted-foreground hover:text-primary transition-colors mb-6 bg-card border border-border/50 px-4 py-2 rounded-full shadow-sm hover:shadow-md">
          <ChevronLeft size={16} className="mr-1 -ml-1" />
          Alle Röstereien
        </Link>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-primary/10 p-4 rounded-2xl text-primary hidden sm:block">
              <Store className="w-8 h-8" />
            </div>
            <div>
              <div className="text-sm font-semibold text-primary tracking-widest uppercase mb-1">Rösterei</div>
              <h1 className="text-4xl sm:text-5xl font-serif font-bold text-foreground">{roastery.name}</h1>
            </div>
          </div>
          <button 
            onClick={handleAddNew}
            className="flex items-center gap-2 px-6 py-3.5 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-2xl shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 transition-all w-full md:w-auto justify-center"
          >
            <Plus size={20} />
            <span>Neuer Kaffee</span>
          </button>
        </div>
      </div>

      {loadingCoffees ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3].map(i => (
            <div key={i} className="bg-card h-80 rounded-2xl border border-border/50 animate-pulse" />
          ))}
        </div>
      ) : coffees?.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-24 bg-card rounded-3xl border-2 border-dashed border-border/80 mt-8"
        >
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
            <CoffeeIcon className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-serif font-bold text-foreground mb-3">Keine Kaffees eingetragen</h2>
          <p className="text-muted-foreground max-w-sm mx-auto mb-8 text-lg">
            Füge den ersten Kaffee für <strong>{roastery.name}</strong> hinzu und starte deine Bewertung.
          </p>
          <button 
            onClick={handleAddNew}
            className="inline-flex items-center gap-2 px-6 py-3 bg-foreground hover:bg-foreground/90 text-background font-semibold rounded-xl shadow-lg transition-all"
          >
            <Plus size={20} />
            <span>Ersten Kaffee anlegen</span>
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {coffees?.map((coffee, i) => (
            <motion.div 
              key={coffee.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <CoffeeCard 
                coffee={coffee} 
                onEdit={() => handleEdit(coffee)}
                onDelete={() => handleDeleteRequest(coffee.id)}
              />
            </motion.div>
          ))}
        </div>
      )}

      <CoffeeModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        roasteryId={roasteryId}
        coffee={editingCoffee} 
      />

      <ConfirmModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={confirmDelete}
        title="Kaffee löschen?"
        message="Möchtest du diesen Kaffee und alle Bewertungen wirklich löschen? Dies kann nicht rückgängig gemacht werden."
        confirmText="Unwiderruflich löschen"
      />
    </Layout>
  );
}
