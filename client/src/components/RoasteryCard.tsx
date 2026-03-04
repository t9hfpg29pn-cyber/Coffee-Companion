import { Link } from "wouter";
import { Edit2, Trash2, Store, ArrowRight } from "lucide-react";
import type { Roastery } from "@shared/schema";
import { motion } from "framer-motion";

export function RoasteryCard({ 
  roastery, 
  onEdit, 
  onDelete 
}: { 
  roastery: Roastery; 
  onEdit: () => void; 
  onDelete: () => void;
}) {
  return (
    <div className="relative group h-full">
      <div className="absolute top-4 right-4 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
        <button 
          onClick={(e) => { e.preventDefault(); onEdit(); }} 
          className="p-2 bg-card border border-border/50 rounded-full text-muted-foreground hover:text-primary hover:border-primary/30 shadow-sm transition-all"
          title="Bearbeiten"
        >
          <Edit2 size={14} />
        </button>
        <button 
          onClick={(e) => { e.preventDefault(); onDelete(); }} 
          className="p-2 bg-card border border-border/50 rounded-full text-muted-foreground hover:text-destructive hover:border-destructive/30 shadow-sm transition-all"
          title="Löschen"
        >
          <Trash2 size={14} />
        </button>
      </div>
      
      <Link href={`/roastery/${roastery.id}`} className="block h-full">
        <div className="bg-card h-full p-6 rounded-2xl border border-border/60 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-primary/20 transition-all duration-300 flex flex-col justify-between overflow-hidden relative">
          <div className="absolute -right-6 -top-6 text-primary/5 group-hover:text-primary/10 transition-colors duration-500">
            <Store size={120} />
          </div>
          
          <div className="relative z-10 pr-16 mb-8">
            <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
              <Store size={20} />
            </div>
            <h3 className="text-2xl font-serif font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
              {roastery.name}
            </h3>
          </div>
          
          <div className="relative z-10 flex items-center text-sm font-semibold text-muted-foreground group-hover:text-primary transition-colors mt-auto">
            <span>Kaffees ansehen</span>
            <ArrowRight size={16} className="ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
          </div>
        </div>
      </Link>
    </div>
  );
}
