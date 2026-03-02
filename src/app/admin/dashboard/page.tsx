'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Order, OrderStatus } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  getLiveOrders, 
  updateOrderStatus, 
  deleteOrder 
} from "@/app/actions";
import { 
  LayoutDashboard, 
  QrCode, 
  ChefHat, 
  LogOut, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  ShoppingBag,
  Sparkles,
  Trash2,
  XCircle
} from "lucide-react";

export default function AdminDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const router = useRouter();
  const { toast } = useToast();

  const fetchOrders = async () => {
    const liveOrders = await getLiveOrders();
    setOrders(liveOrders);
  };

  useEffect(() => {
    const auth = localStorage.getItem('adminAuth');
    if (auth !== 'true') {
      router.push('/admin/login');
      return;
    }
    fetchOrders();
    const interval = setInterval(fetchOrders, 3000);
    return () => clearInterval(interval);
  }, [router]);

  const handleUpdateStatus = async (id: string, status: OrderStatus) => {
    await updateOrderStatus(id, status);
    toast({ title: "Status Updated", description: `Order is now ${status}.` });
    fetchOrders();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Delete this order?')) {
      await deleteOrder(id);
      toast({ title: "Order Removed", description: "The order has been deleted." });
      fetchOrders();
    }
  };

  const pending = orders.filter(o => o.status === 'pending');
  const preparing = orders.filter(o => o.status === 'preparing' || o.status === 'confirmed');
  const revenue = orders.reduce((sum, o) => sum + o.total, 0);

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50';
      case 'confirmed': return 'bg-blue-500/20 text-blue-500 border-blue-500/50';
      case 'preparing': return 'bg-orange-500/20 text-orange-500 border-orange-500/50';
      case 'ready': return 'bg-green-500/20 text-green-500 border-green-500/50';
      case 'delivered': return 'bg-purple-500/20 text-purple-500 border-purple-500/50';
      case 'cancelled': return 'bg-red-500/20 text-red-500 border-red-500/50';
      default: return 'bg-slate-500/20 text-slate-500 border-slate-500/50';
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-950 text-white">
      {/* Sidebar */}
      <aside className="lg:w-72 glass border-r border-white/5 flex flex-col p-6 space-y-8">
        <div className="flex items-center gap-3 p-2">
          <div className="w-12 h-12 gradient-primary rounded-2xl flex items-center justify-center shadow-lg">
            <LayoutDashboard className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold">Canteen Flow</h1>
            <p className="text-[10px] text-muted-foreground uppercase font-black">Admin Panel</p>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          <Button variant="ghost" className="w-full justify-start rounded-xl bg-primary/10 text-primary h-12">
            <LayoutDashboard className="w-5 h-5 mr-3" />
            Live Orders
          </Button>
          <Button variant="ghost" className="w-full justify-start rounded-xl text-muted-foreground hover:bg-white/5 h-12" onClick={() => router.push('/admin/menu-tool')}>
            <Sparkles className="w-5 h-5 mr-3" />
            AI Menu Tool
          </Button>
          <Button variant="ghost" className="w-full justify-start rounded-xl text-muted-foreground hover:bg-white/5 h-12" onClick={() => router.push('/admin/qr')}>
            <QrCode className="w-5 h-5 mr-3" />
            QR Generator
          </Button>
        </nav>

        <Button 
          variant="destructive" 
          className="rounded-xl h-12 bg-red-500/10 text-red-500 hover:bg-red-500/20 border-0"
          onClick={() => {
            localStorage.removeItem('adminAuth');
            router.push('/admin/login');
          }}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10 space-y-10 overflow-auto">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass rounded-[2rem] p-8 flex items-center gap-6">
            <div className="p-4 bg-yellow-500/10 rounded-2xl"><Clock className="w-8 h-8 text-yellow-500" /></div>
            <div>
              <p className="text-3xl font-black">{pending.length}</p>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Pending</p>
            </div>
          </div>
          <div className="glass rounded-[2rem] p-8 flex items-center gap-6">
            <div className="p-4 bg-orange-500/10 rounded-2xl"><ChefHat className="w-8 h-8 text-orange-500" /></div>
            <div>
              <p className="text-3xl font-black">{preparing.length}</p>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Cooking</p>
            </div>
          </div>
          <div className="glass rounded-[2rem] p-8 flex items-center gap-6">
            <div className="p-4 bg-purple-500/10 rounded-2xl"><ShoppingBag className="w-8 h-8 text-purple-500" /></div>
            <div>
              <p className="text-3xl font-black">{orders.length}</p>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Total Orders</p>
            </div>
          </div>
          <div className="glass rounded-[2rem] p-8 flex items-center gap-6">
            <div className="p-4 bg-green-500/10 rounded-2xl"><TrendingUp className="w-8 h-8 text-green-500" /></div>
            <div>
              <p className="text-3xl font-black">₹{revenue}</p>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Revenue</p>
            </div>
          </div>
        </div>

        {/* Live Orders Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black flex items-center gap-3">
              Live Orders
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
            </h2>
            <p className="text-sm text-muted-foreground font-medium">Last updated: Just now</p>
          </div>

          {orders.length === 0 ? (
            <div className="glass rounded-[2rem] p-20 text-center space-y-4">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto text-4xl">📭</div>
              <p className="text-muted-foreground font-medium text-lg">No orders yet. Waiting for hungry customers...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {orders.map((order) => (
                <div key={order.id} className="glass rounded-[2rem] overflow-hidden flex flex-col">
                  <div className={`px-6 py-4 flex items-center justify-between border-b border-white/5`}>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center font-bold text-xs">
                        T{order.tableNumber}
                      </div>
                      <span className="font-bold text-sm tracking-tight">{order.id.split('-')[1]}</span>
                    </div>
                    <Badge variant="outline" className={`rounded-full px-3 py-1 font-bold text-[10px] uppercase ${getStatusColor(order.status)}`}>
                      {order.status}
                    </Badge>
                  </div>

                  <div className="p-6 flex-1 space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-black text-lg">{order.customerName}</p>
                        <p className="text-[10px] text-muted-foreground uppercase font-bold">{new Date(order.createdAt).toLocaleTimeString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-black text-accent">₹{order.total}</p>
                        <p className="text-[10px] text-muted-foreground uppercase font-bold">{order.paymentMethod}</p>
                      </div>
                    </div>

                    <div className="space-y-2 bg-white/5 rounded-2xl p-4 border border-white/5">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex justify-between text-xs">
                          <span className="text-muted-foreground">{item.image} {item.name} <b className="text-white">× {item.quantity}</b></span>
                          <span className="font-bold">₹{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>

                    {order.specialInstructions && (
                      <div className="p-3 bg-yellow-500/10 rounded-xl border border-yellow-500/20">
                        <p className="text-[10px] font-bold text-yellow-500 uppercase flex items-center gap-1.5 mb-0.5">
                          <span>📝</span> Instructions
                        </p>
                        <p className="text-xs italic text-muted-foreground leading-relaxed">{order.specialInstructions}</p>
                      </div>
                    )}
                  </div>

                  <div className="p-6 pt-0 mt-auto grid grid-cols-2 gap-3">
                    {order.status === 'pending' && (
                      <>
                        <Button className="rounded-xl bg-blue-500 hover:bg-blue-600 font-bold" onClick={() => handleUpdateStatus(order.id, 'confirmed')}>
                          Confirm
                        </Button>
                        <Button variant="ghost" className="rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500/20" onClick={() => handleUpdateStatus(order.id, 'cancelled')}>
                          Cancel
                        </Button>
                      </>
                    )}
                    {order.status === 'confirmed' && (
                      <Button className="col-span-2 rounded-xl gradient-primary font-bold" onClick={() => handleUpdateStatus(order.id, 'preparing')}>
                        Start Preparing
                      </Button>
                    )}
                    {order.status === 'preparing' && (
                      <Button className="col-span-2 rounded-xl bg-green-500 hover:bg-green-600 font-bold" onClick={() => handleUpdateStatus(order.id, 'ready')}>
                        Mark Ready 🔔
                      </Button>
                    )}
                    {order.status === 'ready' && (
                      <Button className="col-span-2 rounded-xl gradient-success font-bold text-accent-foreground" onClick={() => handleUpdateStatus(order.id, 'delivered')}>
                        Complete Delivery
                      </Button>
                    )}
                    {order.status === 'delivered' && (
                      <Button variant="ghost" className="col-span-2 rounded-xl bg-white/5 text-muted-foreground h-10" onClick={() => handleDelete(order.id)}>
                        <Trash2 className="w-4 h-4 mr-2" />
                        Archive Order
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
