'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { CANTEEN_DEFAULT_CONFIG } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { MapPin, ArrowRight, Lock } from "lucide-react";

export default function LandingPage() {
  const [tableNumber, setTableNumber] = useState<number | null>(null);
  const router = useRouter();

  useEffect(() => {
    const savedTable = localStorage.getItem('tableNumber');
    if (savedTable) {
      setTableNumber(parseInt(savedTable));
    }
  }, []);

  const handleSelectTable = (num: number) => {
    setTableNumber(num);
    localStorage.setItem('tableNumber', num.toString());
  };

  const handleStart = () => {
    if (tableNumber) {
      router.push('/menu');
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Background Blobs */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary rounded-full blur-[120px] animate-pulse-soft" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent rounded-full blur-[120px] animate-pulse-soft" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 w-full max-w-md flex flex-col items-center text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <div className="w-24 h-24 gradient-primary rounded-3xl flex items-center justify-center shadow-2xl transform rotate-6 hover:rotate-0 transition-all duration-500 cursor-pointer">
          <span className="text-5xl">🍽️</span>
        </div>

        <div className="space-y-4">
          <h1 className="text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
            {CANTEEN_DEFAULT_CONFIG.name}
          </h1>
          <p className="text-lg text-muted-foreground font-medium">
            {CANTEEN_DEFAULT_CONFIG.welcomeMessage}
          </p>
        </div>

        <div className="glass w-full rounded-[2rem] p-8 space-y-6">
          <div className="flex items-center justify-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider">
            <MapPin className="w-4 h-4" />
            Select Your Table
          </div>
          
          <div className="grid grid-cols-4 gap-3">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
              <button
                key={num}
                onClick={() => handleSelectTable(num)}
                className={`
                  aspect-square rounded-2xl font-bold text-lg transition-all
                  ${tableNumber === num 
                    ? 'gradient-primary text-white scale-110 shadow-lg shadow-primary/25 ring-2 ring-white/20' 
                    : 'bg-white/5 hover:bg-white/10 text-muted-foreground'}
                `}
              >
                {num}
              </button>
            ))}
          </div>

          <Button 
            disabled={!tableNumber}
            onClick={handleStart}
            className={`
              w-full h-14 rounded-2xl font-bold text-lg transition-all
              ${tableNumber ? 'gradient-primary hover:opacity-90 active:scale-95' : 'bg-white/10'}
            `}
          >
            Start Ordering
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>

        <div className="flex flex-col items-center gap-4">
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-lg">📱</span>
            Or scan table QR code for instant access
          </p>
          
          <Button 
            variant="ghost" 
            onClick={() => router.push('/admin/login')}
            className="text-muted-foreground hover:text-white hover:bg-white/5"
          >
            <Lock className="w-4 h-4 mr-2" />
            Admin Dashboard
          </Button>
        </div>
      </div>

      <footer className="mt-12 text-sm text-muted-foreground font-medium opacity-50">
        {CANTEEN_DEFAULT_CONFIG.footerText}
      </footer>
    </div>
  );
}
