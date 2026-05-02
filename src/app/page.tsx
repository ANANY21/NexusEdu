"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, ArrowRight, Mail, Lock, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { login, register } from "@/actions/auth.actions";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/theme-toggle";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleAuth = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const result = isLogin ? await login(formData) : await register(formData);

    if (result.error) {
      setError(result.error);
      setLoading(false);
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Web Background Image */}
      <div 
        className="absolute inset-0 z-[-2] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop')" }}
      />
      {/* Overlay to ensure text readability */}
      <div className="absolute inset-0 z-[-1] bg-background/80 dark:bg-background/90 backdrop-blur-sm" />

      {/* Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/40 rounded-full blur-[120px] pointer-events-none z-[-1]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/40 rounded-full blur-[120px] pointer-events-none z-[-1]" />

      {/* Theme Toggle Navbar */}
      <div className="absolute top-4 right-6 z-50">
        <ThemeToggle />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          
          {/* Left Side: Brand & Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="hidden lg:flex flex-col justify-center text-left space-y-6"
          >
            <div className="flex items-center space-x-3 text-primary">
              <GraduationCap className="h-12 w-12" />
              <h1 className="text-4xl font-bold tracking-tight text-foreground">Nexus<span className="text-primary">Edu</span></h1>
            </div>
            <h2 className="text-5xl font-extrabold tracking-tight text-foreground">
              Manage results with <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                unmatched elegance.
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-md">
              A premium, intelligent platform designed for students, teachers, and administrators to track academic performance seamlessly.
            </p>
            
            {/* Glassmorphic floating card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="mt-8 relative"
            >
              <div className="glass-panel p-6 rounded-2xl w-80 shadow-2xl border border-white/20 dark:border-white/10 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/10 dark:from-white/10 dark:to-transparent opacity-50" />
                <div className="relative z-10 flex items-center space-x-4">
                  <div className="h-12 w-12 bg-primary/20 rounded-full flex items-center justify-center">
                    <span className="text-primary font-bold">A+</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Alice Johnson</p>
                    <p className="text-sm text-muted-foreground">Top Achiever 🎉</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side: Auth Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <Card className="w-full max-w-md p-8 glass shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent dark:from-white/5 dark:to-transparent opacity-50 pointer-events-none" />
              <div className="relative z-10">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-foreground">
                    {isLogin ? "Welcome Back" : "Create Account"}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    {isLogin ? "Enter your credentials to access your dashboard." : "Join NexusEdu and start managing results."}
                  </p>
                </div>

                <form onSubmit={handleAuth} className="space-y-4">
                  {error && (
                    <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-md border border-destructive/20">
                      {error}
                    </div>
                  )}
                  {!isLogin && (
                    <div className="space-y-2">
                      <div className="relative">
                        <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input name="name" placeholder="Full Name" className="pl-10 h-11 bg-background/50" required />
                      </div>
                    </div>
                  )}
                  <div className="space-y-2">
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input name="email" type="email" placeholder="Email Address" className="pl-10 h-11 bg-background/50" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input name="password" type="password" placeholder="Password" className="pl-10 h-11 bg-background/50" required />
                    </div>
                  </div>

                  {isLogin && (
                    <div className="flex justify-end">
                      <a href="#" className="text-sm text-primary hover:underline transition-all">Forgot password?</a>
                    </div>
                  )}

                  <Button type="submit" disabled={loading} className="w-full h-11 text-base font-semibold group mt-4">
                    {loading ? "Please wait..." : isLogin ? "Sign In" : "Sign Up"}
                    {!loading && <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />}
                  </Button>
                </form>

                <div className="mt-8 text-center text-sm text-muted-foreground">
                  {isLogin ? "Don't have an account? " : "Already have an account? "}
                  <button
                    onClick={() => setIsLogin(!isLogin)}
                    className="font-semibold text-primary hover:text-primary/80 transition-colors"
                  >
                    {isLogin ? "Sign Up" : "Sign In"}
                  </button>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
