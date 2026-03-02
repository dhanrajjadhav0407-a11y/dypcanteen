'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MENU_ITEMS, CATEGORIES, CANTEEN_DEFAULT_CONFIG } from "@/lib/constants";
import { CartItem, MenuItem } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CartDrawer } from "@/components/cart-drawer";
import { ShoppingCart, Search, ArrowLeft, Clock, Flame } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { placeOrder } from "../actions";

export default function MenuPage() {
  const [tableNumber, setTableNumber] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [isOrdering, setIsOrdering] = useState(false);

  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const table = localStorage.getItem('tableNumber');
    if (!table) {
      router.push('/');
    } else {
      setTableNumber(parseInt(table));
    }
  }, [router]);

  const filteredItems = MENU_ITEMS.filter(item => {
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    toast({
      title: "Added to cart",
      description: `${item.name} added successfully!`,
    });
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const handleCheckout = async () => {
    if (!customerName) {
      toast({ title: "Name Required", description: "Please enter your name to place the order.", variant: "destructive" });
      return;
    }

    setIsOrdering(true);
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    try {
      const order = await placeOrder({
        tableNumber: tableNumber!,
        customerName,
        items: cart,
        total,
        status: 'pending',
        paymentMethod,
        specialInstructions,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      
      localStorage.setItem('lastOrderId', order.id);
      toast({ title: "Order Placed!", description: "Your delicious food is being prepared." });
      router.push('/tracking');
    } catch (err) {
      toast({ title: "Error", description: "Failed to place order. Please try again.", variant: "destructive" });
    } finally {
      setIsOrdering(false);
    }
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen flex flex-col pb-24">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 glass-dark border-b border-white/10 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <Button 
            variant="ghost" 
            size="icon" 
            className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10"
            onClick={() => router.push('/')}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="text-center">
            <h1 className="font-bold text-lg">{CANTEEN_DEFAULT_CONFIG.name}</h1>
            <p className="text-xs text-primary font-bold tracking-widest uppercase">Table {tableNumber}</p>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 gradient-accent rounded-full text-[10px] font-black flex items-center justify-center text-accent-foreground animate-bounce">
                {cartCount}
              </span>
            )}
          </Button>
        </div>

        <div className="relative group">
          <Input 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for dishes, snacks..." 
            className="w-full h-12 pl-12 rounded-xl bg-white/5 border-white/10 focus:border-primary/50 transition-all"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
        </div>

        <div className="flex gap-3 overflow-x-auto scrollbar-hide py-4 mt-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`
                flex-shrink-0 px-6 py-3 rounded-2xl font-semibold flex items-center gap-2 transition-all
                ${selectedCategory === cat.id 
                  ? 'gradient-primary text-white shadow-lg shadow-primary/20 scale-105' 
                  : 'bg-white/5 text-muted-foreground hover:bg-white/10'}
              `}
            >
              <span>{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>
      </header>

      {/* Menu Grid */}
      <main className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {filteredItems.map((item) => {
          const inCart = cart.find(i => i.id === item.id);
          return (
            <div key={item.id} className="glass rounded-3xl overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
              <div className="relative h-48 flex items-center justify-center bg-gradient-to-br from-white/5 to-white/10 text-7xl select-none group-hover:scale-110 transition-transform duration-500">
                {item.image}
                {item.popular && (
                  <div className="absolute top-4 left-4 gradient-accent px-3 py-1 rounded-full flex items-center gap-1.5 shadow-lg shadow-accent/20">
                    <Flame className="w-3.5 h-3.5 text-accent-foreground fill-current" />
                    <span className="text-[10px] font-black text-accent-foreground tracking-tighter uppercase">Hot Choice</span>
                  </div>
                )}
                <div className="absolute bottom-4 right-4 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 flex items-center gap-1.5">
                  <Clock className="w-3 h-3 text-muted-foreground" />
                  <span className="text-[10px] text-white font-semibold">{item.prepTime} min</span>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <div className="space-y-1">
                  <h3 className="font-bold text-lg leading-tight">{item.name}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 min-h-[2.5rem]">{item.description}</p>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-accent">₹{item.price}</span>
                  {inCart ? (
                    <div className="flex items-center gap-3 bg-white/5 p-1 rounded-xl border border-white/10">
                      <Button 
                        size="icon" 
                        variant="ghost" 
                        className="w-8 h-8 rounded-lg"
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        -
                      </Button>
                      <span className="font-bold">{inCart.quantity}</span>
                      <Button 
                        size="icon" 
                        variant="ghost" 
                        className="w-8 h-8 rounded-lg gradient-primary"
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        +
                      </Button>
                    </div>
                  ) : (
                    <Button 
                      onClick={() => addToCart(item)}
                      className="rounded-xl px-6 gradient-primary font-bold shadow-lg shadow-primary/10"
                    >
                      Add +
                    </Button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </main>

      {/* Floating Cart Button (Mobile) */}
      {cartCount > 0 && (
        <div className="fixed bottom-6 left-6 right-6 z-50 animate-in slide-in-from-bottom-8 duration-500">
          <Button 
            className="w-full h-16 rounded-2xl gradient-primary shadow-2xl shadow-primary/30 flex items-center justify-between px-8 text-lg font-bold group"
            onClick={() => setIsCartOpen(true)}
          >
            <div className="flex items-center gap-4">
              <div className="bg-white/20 w-10 h-10 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform">
                {cartCount}
              </div>
              View Your Cart
            </div>
            <span className="text-xl">₹{cartTotal}</span>
          </Button>
        </div>
      )}

      {/* Components */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
        <DialogContent className="bg-background border-white/10 max-w-md rounded-[2rem]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              <span className="p-3 gradient-success rounded-2xl">💰</span>
              Complete Payment
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 py-4">
            <div className="space-y-2">
              <Label className="text-muted-foreground">Your Name</Label>
              <Input 
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Ex: John Doe" 
                className="rounded-xl h-12 bg-white/5 border-white/10"
              />
            </div>

            <div className="space-y-3">
              <Label className="text-muted-foreground">Payment Method</Label>
              <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="grid grid-cols-2 gap-3">
                <div className="relative">
                  <RadioGroupItem value="upi" id="upi" className="peer sr-only" />
                  <Label htmlFor="upi" className="flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-white/10 bg-white/5 cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10 transition-all">
                    <span className="text-2xl mb-1">📱</span>
                    <span className="font-bold">UPI</span>
                  </Label>
                </div>
                <div className="relative">
                  <RadioGroupItem value="card" id="card" className="peer sr-only" />
                  <Label htmlFor="card" className="flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-white/10 bg-white/5 cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10 transition-all">
                    <span className="text-2xl mb-1">💳</span>
                    <span className="font-bold">Card</span>
                  </Label>
                </div>
                <div className="relative">
                  <RadioGroupItem value="cash" id="cash" className="peer sr-only" />
                  <Label htmlFor="cash" className="flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-white/10 bg-white/5 cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10 transition-all">
                    <span className="text-2xl mb-1">💵</span>
                    <span className="font-bold">Cash</span>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label className="text-muted-foreground">Special Instructions</Label>
              <Textarea 
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="No onions, extra spicy, etc." 
                className="rounded-xl bg-white/5 border-white/10 resize-none h-20"
              />
            </div>

            <div className="pt-4 border-t border-white/10">
              <div className="flex justify-between items-center mb-6">
                <span className="text-lg font-medium text-muted-foreground">Total to Pay</span>
                <span className="text-3xl font-black text-accent">₹{cartTotal}</span>
              </div>
              <Button 
                onClick={handleCheckout}
                disabled={isOrdering}
                className="w-full h-14 rounded-2xl gradient-success text-lg font-bold shadow-xl shadow-green-500/20"
              >
                {isOrdering ? 'Processing Order...' : 'Confirm & Pay Now'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
