'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Order } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2, Circle, Clock, ReceiptText, ChefHat, BellRing, PackageCheck } from "lucide-react";
import { getLiveOrders } from "../actions";
import { Progress } from "@/components/ui/progress";

export default function TrackingPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [tableNumber, setTableNumber] = useState<number | null>(null);
  const router = useRouter();

  const fetchOrders = async () => {
    const allOrders = await getLiveOrders();
    const table = localStorage.getItem('tableNumber');
    if (table) {
      setTableNumber(parseInt(table));
      const filtered = allOrders.filter(o => o.tableNumber === parseInt(table));
      setOrders(filtered);
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 3000);
    return () => clearInterval(interval);
  }, []);

  const getStatusProgress = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 10;
      case 'confirmed': return 30;
      case 'preparing': return 60;
      case 'ready': return 90;
      case 'delivered': return 100;
      default: return 0;
    }
  };

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'pending': return <Clock className="w-5 h-5" />;
      case 'confirmed': return <ReceiptText className="w-5 h-5" />;
      case 'preparing': return <ChefHat className="w-5 h-5" />;
      case 'ready': return <BellRing className="w-5 h-5" />;
      case 'delivered': return <PackageCheck className="w-5 h-5" />;
      default: return <Circle className="w-5 h-5" />;
    }
  };

  const statusSteps = ['pending', 'confirmed', 'preparing', 'ready', 'delivered'];

  return (
    <div className="min-h-screen flex flex-col p-6 space-y-8 max-w-2xl mx-auto">
      <header className="flex items-center justify-between">
        <Button 
          variant="ghost" 
          size="icon" 
          className="w-10 h-10 rounded-xl bg-white/5"
          onClick={() => router.push('/menu')}
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-2xl font-bold">Order Tracking</h1>
        <div className="w-10" />
      </header>

      {orders.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6">
          <span className="text-8xl">📋</span>
          <h2 className="text-2xl font-bold">No active orders</h2>
          <p className="text-muted-foreground">Order some delicious food to see it here!</p>
          <Button 
            className="rounded-xl h-12 px-8 gradient-primary font-bold"
            onClick={() => router.push('/menu')}
          >
            Go to Menu
          </Button>
        </div>
      ) : (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {orders.map((order) => (
            <div key={order.id} className="glass rounded-[2rem] overflow-hidden">
              <div className={`p-6 bg-gradient-to-r ${order.status === 'delivered' ? 'from-green-500/20 to-green-600/20' : 'from-primary/20 to-purple-500/20'} border-b border-white/10`}>
                <div className="flex justify-between items-start mb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-primary font-black uppercase text-xs tracking-widest">
                      {getStatusIcon(order.status)}
                      {order.status}
                    </div>
                    <h2 className="text-xl font-bold">Order #{order.id.split('-')[1]}</h2>
                  </div>
                  <span className="text-2xl font-black text-accent">₹{order.total}</span>
                </div>
                
                <div className="space-y-4">
                  <Progress value={getStatusProgress(order.status)} className="h-2 bg-white/10" />
                  <div className="flex justify-between">
                    {statusSteps.map((step, idx) => (
                      <div key={step} className="flex flex-col items-center gap-1.5">
                        <div className={`w-3 h-3 rounded-full ${statusSteps.indexOf(order.status) >= idx ? 'bg-primary' : 'bg-white/10'} transition-all`} />
                        <span className="text-[8px] uppercase font-bold text-muted-foreground">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Your Dishes</h3>
                  <div className="space-y-2">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/5">
                        <div className="flex items-center gap-3">
                          <span className="text-xl">{item.image}</span>
                          <div>
                            <p className="font-semibold text-sm">{item.name}</p>
                            <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                          </div>
                        </div>
                        <span className="text-sm font-bold">₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {order.specialInstructions && (
                  <div className="p-4 rounded-xl bg-accent/5 border border-accent/20">
                    <p className="text-xs font-bold text-accent uppercase mb-1 flex items-center gap-1.5">
                      <span>📝</span> Special Instructions
                    </p>
                    <p className="text-sm italic text-muted-foreground">{order.specialInstructions}</p>
                  </div>
                )}

                <div className="flex justify-between items-center text-xs text-muted-foreground pt-4 border-t border-white/5">
                  <p>Placed: {new Date(order.createdAt).toLocaleTimeString()}</p>
                  <p className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    Live Updating
                  </p>
                </div>
              </div>
            </div>
          ))}

          <Button 
            className="w-full h-14 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 text-lg font-bold"
            onClick={() => router.push('/menu')}
          >
            Order Something Else
          </Button>
        </div>
      )}
    </div>
  );
}
