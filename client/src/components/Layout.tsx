import { Link } from "wouter";
import { Coffee } from "lucide-react";
import React from "react";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="bg-card/80 backdrop-blur-md border-b border-border/50 sticky top-0 z-30 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group">
            <div className="bg-primary/10 p-2.5 rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
              <Coffee className="w-6 h-6" />
            </div>
            <span className="font-serif font-bold text-2xl tracking-tight">Kaffee Notizen</span>
          </Link>
        </div>
      </header>
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-8 md:py-12">
        {children}
      </main>
    </div>
  );
}
