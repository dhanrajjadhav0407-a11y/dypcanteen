'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { ShieldAlert, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminLoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo credentials matching the original code request
    if (username === 'DYPCANTEEN' && password === 'dyp@2407') {
      localStorage.setItem('adminAuth', 'true');
      toast({ title: "Welcome Back, Admin!", description: "Access granted to dashboard." });
      router.push('/admin/dashboard');
    } else {
      toast({ title: "Access Denied", description: "Invalid credentials.", variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-950">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 gradient-primary rounded-3xl flex items-center justify-center mx-auto shadow-2xl">
            <ShieldAlert className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-black">Admin Access</h1>
          <p className="text-muted-foreground">Secure dashboard for canteen management</p>
        </div>

        <form onSubmit={handleLogin} className="glass p-8 rounded-[2rem] space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Username</label>
              <Input 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="DYPCANTEEN"
                className="h-12 rounded-xl bg-white/5 border-white/10"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Password</label>
              <Input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="h-12 rounded-xl bg-white/5 border-white/10"
                required
              />
            </div>
          </div>

          <Button type="submit" className="w-full h-14 rounded-xl gradient-primary text-lg font-bold">
            Sign In
          </Button>

          <p className="text-center text-[10px] text-muted-foreground font-medium uppercase tracking-tighter">
            Credentials: DYPCANTEEN / dyp@2407
          </p>
        </form>

        <Button 
          variant="link" 
          onClick={() => router.push('/')}
          className="w-full text-muted-foreground hover:text-white"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Main Site
        </Button>
      </div>
    </div>
  );
}
