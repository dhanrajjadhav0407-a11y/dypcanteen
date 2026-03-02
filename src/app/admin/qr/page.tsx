'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Download, Printer, QrCode } from "lucide-react";

export default function QRGeneratorPage() {
  const [baseUrl, setBaseUrl] = useState('');
  const router = useRouter();

  useEffect(() => {
    setBaseUrl(window.location.origin);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-950 p-6 lg:p-12">
      <header className="max-w-6xl mx-auto flex items-center justify-between mb-12 print:hidden">
        <Button 
          variant="ghost" 
          onClick={() => router.push('/admin/dashboard')}
          className="rounded-xl bg-white/5 hover:bg-white/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Dashboard
        </Button>
        <div className="flex items-center gap-3">
          <QrCode className="w-6 h-6 text-primary" />
          <h1 className="text-2xl font-black">Table QR Codes</h1>
        </div>
        <Button 
          className="rounded-xl gradient-primary font-bold"
          onClick={handlePrint}
        >
          <Printer className="w-4 h-4 mr-2" />
          Print All
        </Button>
      </header>

      <main className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((tableNum) => {
            const qrUrl = `${baseUrl}?table=${tableNum}`;
            return (
              <div 
                key={tableNum} 
                className="glass rounded-[2rem] p-10 flex flex-col items-center text-center space-y-6 group hover:border-primary/50 transition-all print:bg-white print:text-black print:border-black print:shadow-none"
              >
                <div className="space-y-1">
                  <h3 className="text-2xl font-black">Table {tableNum}</h3>
                  <p className="text-xs text-muted-foreground uppercase font-black print:text-gray-500">Scan to Order</p>
                </div>
                
                <div className="p-4 bg-white rounded-3xl shadow-2xl group-hover:scale-105 transition-transform">
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrUrl)}`}
                    alt={`Table ${tableNum} QR`}
                    className="w-40 h-40"
                  />
                </div>

                <div className="space-y-4 w-full print:hidden">
                  <div className="p-2 bg-white/5 rounded-xl text-[8px] font-mono break-all opacity-50">
                    {qrUrl}
                  </div>
                  <Button variant="ghost" className="w-full h-10 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold">
                    <Download className="w-4 h-4 mr-2" />
                    Download PNG
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <style jsx global>{`
        @media print {
          body { background: white !important; }
          .glass { border: 1px solid black !important; backdrop-filter: none !important; background: white !important; color: black !important; }
          .print\:hidden { display: none !important; }
          main { max-width: 100% !important; }
          .grid { display: grid !important; grid-template-columns: repeat(2, 1fr) !important; gap: 20px !important; }
        }
      `}</style>
    </div>
  );
}
