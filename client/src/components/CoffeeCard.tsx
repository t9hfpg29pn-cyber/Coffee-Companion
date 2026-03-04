import { Edit2, Trash2, Droplets, Wind, Quote } from "lucide-react";
import type { Coffee } from "@shared/schema";

export function CoffeeCard({ 
  coffee, 
  onEdit, 
  onDelete 
}: { 
  coffee: Coffee; 
  onEdit: () => void; 
  onDelete: () => void;
}) {
  return (
    <div className="bg-card rounded-2xl p-6 border border-border/60 shadow-sm hover:shadow-lg transition-all duration-300 group flex flex-col h-full relative">
      
      <div className="absolute top-4 right-4 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button 
          onClick={onEdit} 
          className="p-2 bg-background border border-border/50 rounded-full text-muted-foreground hover:text-primary hover:border-primary/30 shadow-sm transition-all"
        >
          <Edit2 size={14} />
        </button>
        <button 
          onClick={onDelete} 
          className="p-2 bg-background border border-border/50 rounded-full text-muted-foreground hover:text-destructive hover:border-destructive/30 shadow-sm transition-all"
        >
          <Trash2 size={14} />
        </button>
      </div>

      <div className="mb-5 pr-16">
        <h3 className="text-2xl font-serif font-bold text-foreground mb-2 leading-tight">
          {coffee.name}
        </h3>
        {coffee.pricePerKg && (
          <span className="inline-block text-xs font-semibold tracking-wide text-primary bg-primary/10 px-3 py-1 rounded-full">
            {coffee.pricePerKg.includes('€') ? coffee.pricePerKg : `${coffee.pricePerKg} €`}
          </span>
        )}
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-muted/30 p-3 rounded-xl border border-border/50">
          <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-1">Hase Rating</div>
          <div className="text-3xl font-serif text-primary leading-none">
            {coffee.userRating}<span className="text-lg text-primary/50">/10</span>
          </div>
        </div>
        <div className="bg-muted/30 p-3 rounded-xl border border-border/50">
          <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-1">Dodo Rating</div>
          <div className="text-3xl font-serif text-accent leading-none">
            {coffee.wifeRating}<span className="text-lg text-accent/50">/10</span>
          </div>
        </div>
      </div>

      <div className="space-y-4 mb-6 flex-1">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center text-muted-foreground">
            <Droplets size={16} className="mr-2 opacity-70" />
            <span>Mahlgrad (fein - grob)</span>
          </div>
          <div className="flex gap-1">
            {[1,2,3,4,5].map(i => (
              <div key={i} className={`w-2 h-2 rounded-full ${i <= (coffee.grindDegree || 0) ? 'bg-foreground' : 'bg-border'}`} />
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center text-muted-foreground">
            <Wind size={16} className="mr-2 opacity-70" />
            <span>Aroma (kräftig - fruchtig)</span>
          </div>
          <div className="flex gap-1">
            {[1,2,3,4,5].map(i => (
              <div key={i} className={`w-2 h-2 rounded-full ${i <= (coffee.aromaProfile || 0) ? 'bg-primary' : 'bg-border'}`} />
            ))}
          </div>
        </div>
      </div>
      
      {(coffee.aromaDescription || coffee.otherNotes) && (
        <div className="mt-auto pt-5 border-t border-border/60 space-y-4">
          {coffee.aromaDescription && (
            <div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-1 flex items-center">
                <Quote size={10} className="mr-1" /> Beschreibung
              </div>
              <p className="text-sm italic text-foreground/80 leading-relaxed">"{coffee.aromaDescription}"</p>
            </div>
          )}
          {coffee.otherNotes && (
            <div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mb-1">Sonstiges</div>
              <p className="text-sm text-foreground/80 leading-relaxed">{coffee.otherNotes}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
