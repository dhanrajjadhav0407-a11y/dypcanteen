'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Sparkles, ArrowLeft, Send, Check, Copy } from "lucide-react";
import { generateMenuItemDescription } from "@/ai/flows/admin-menu-item-description-generator";
import { useToast } from "@/hooks/use-toast";

export default function MenuToolPage() {
  const [itemName, setItemName] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState('');
  const router = useRouter();
  const { toast } = useToast();

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName) return;
    
    setIsLoading(true);
    try {
      const output = await generateMenuItemDescription({
        itemName,
        keyIngredients: ingredients.split(',').map(i => i.trim()).filter(Boolean)
      });
      setResult(output.description);
    } catch (err) {
      toast({ title: "Generation Failed", description: "AI could not process this request.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    toast({ title: "Copied!", description: "Description copied to clipboard." });
  };

  return (
    <div className="min-h-screen bg-slate-950 p-6 lg:p-12">
      <header className="max-w-4xl mx-auto flex items-center justify-between mb-12">
        <Button 
          variant="ghost" 
          onClick={() => router.push('/admin/dashboard')}
          className="rounded-xl bg-white/5 hover:bg-white/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Dashboard
        </Button>
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-primary" />
          <h1 className="text-2xl font-black">AI Menu Assistant</h1>
        </div>
        <div className="w-20" />
      </header>

      <main className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-8 animate-in slide-in-from-left-4 duration-700">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold">Enhance Your Menu</h2>
            <p className="text-muted-foreground">Enter your dish details and let our AI craft a mouth-watering description for your customers.</p>
          </div>

          <form onSubmit={handleGenerate} className="glass p-8 rounded-[2rem] space-y-6">
            <div className="space-y-2">
              <Label className="uppercase text-[10px] font-black tracking-widest text-primary">Dish Name</Label>
              <Input 
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                placeholder="Ex: Spicy Avocado Toast"
                className="h-12 rounded-xl bg-white/5 border-white/10"
                required
              />
            </div>
            <div className="space-y-2">
              <Label className="uppercase text-[10px] font-black tracking-widest text-primary">Key Ingredients (Optional)</Label>
              <Input 
                value={ingredients}
                onChange={(e) => setIngredients(e.target.value)}
                placeholder="Ex: Sourdough, Chili flakes, Lime"
                className="h-12 rounded-xl bg-white/5 border-white/10"
              />
              <p className="text-[10px] text-muted-foreground italic">Separate ingredients with commas.</p>
            </div>
            <Button 
              type="submit" 
              disabled={isLoading || !itemName}
              className="w-full h-14 rounded-2xl gradient-primary font-bold text-lg"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Generating...
                </div>
              ) : (
                <>
                  Generate Description
                  <Send className="w-5 h-5 ml-2" />
                </>
              )}
            </Button>
          </form>
        </div>

        <div className="animate-in slide-in-from-right-4 duration-700">
          <div className={`h-full flex flex-col items-center justify-center text-center p-10 glass rounded-[2rem] border-dashed border-2 border-white/10 transition-all ${result ? 'border-primary/50 bg-primary/5' : ''}`}>
            {!result ? (
              <div className="space-y-4">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                  <Sparkles className="w-8 h-8 text-muted-foreground opacity-50" />
                </div>
                <p className="text-muted-foreground font-medium">Your AI-generated description will appear here.</p>
              </div>
            ) : (
              <div className="space-y-6 w-full text-left">
                <div className="flex items-center justify-between">
                  <span className="bg-primary/20 text-primary px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">AI Generated Result</span>
                  <Button variant="ghost" size="icon" className="rounded-xl hover:bg-white/10" onClick={copyToClipboard}>
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-2xl font-semibold leading-relaxed text-white">
                  "{result}"
                </p>
                <div className="pt-6 border-t border-white/10">
                  <p className="text-xs text-muted-foreground italic">💡 Tip: You can edit this directly in your menu settings.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
