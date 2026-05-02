"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Award, Share2, Download, CheckCircle2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ResultPage() {
  const params = useParams();
  const studentId = params.id as string;
  const [showCelebration, setShowCelebration] = useState(false);

  const studentResult = {
    name: "Alice Johnson",
    rollNumber: studentId || "S1001",
    grade: "A+",
    percentage: 95.4,
    status: "Passed with Distinction",
    subjects: [
      { name: "Mathematics", marks: 98, total: 100 },
      { name: "Physics", marks: 95, total: 100 },
      { name: "Chemistry", marks: 92, total: 100 },
      { name: "Computer Science", marks: 100, total: 100 },
      { name: "English", marks: 92, total: 100 },
    ],
  };

  useEffect(() => {
    if (studentResult.percentage > 90) {
      setShowCelebration(true);
    }
  }, [studentResult.percentage]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden">
      {/* Web Background Image */}
      <div 
        className="absolute inset-0 z-[-2] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1606761568499-6d2451b23c66?q=80&w=1974&auto=format&fit=crop')" }}
      />
      {/* Overlay to ensure text readability */}
      <div className="absolute inset-0 z-[-1] bg-background/80 dark:bg-background/90 backdrop-blur-sm" />

      {/* Dynamic Background Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/30 rounded-full blur-[150px] pointer-events-none z-[-1]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-accent/30 rounded-full blur-[150px] pointer-events-none z-[-1]" />

      {/* Celebratory Particles (Framer Motion) */}
      {showCelebration && (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-4xl"
              initial={{ 
                opacity: 1, 
                y: "110vh", 
                x: `${Math.random() * 100}vw`,
                rotate: 0 
              }}
              animate={{ 
                opacity: 0, 
                y: "-10vh",
                x: `${Math.random() * 100}vw`,
                rotate: 360 
              }}
              transition={{ 
                duration: 2 + Math.random() * 3, 
                ease: "easeOut",
                delay: Math.random() * 0.5
              }}
            >
              {['🎉', '✨', '🌟', '🎊'][Math.floor(Math.random() * 4)]}
            </motion.div>
          ))}
        </div>
      )}

      <div className="w-full max-w-3xl relative z-10 mb-6">
        <Link href="/dashboard" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
        </Link>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
        className="w-full max-w-3xl relative z-10"
      >
        <Card className="glass-panel overflow-hidden border-2 border-primary/20 shadow-2xl relative">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-primary to-accent p-8 text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-white/10 dark:bg-black/10 backdrop-blur-sm" />
            <div className="relative z-10 flex flex-col items-center">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1, rotate: 360 }}
                transition={{ duration: 0.8, type: "spring", delay: 0.2 }}
                className="bg-white p-4 rounded-full shadow-xl mb-4 text-primary"
              >
                <Award className="h-12 w-12" />
              </motion.div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
                {studentResult.name}
              </h1>
              <p className="text-primary-foreground/80 font-medium text-lg">
                Roll Number: {studentResult.rollNumber}
              </p>
            </div>
          </div>

          <CardContent className="p-8">
            <div className="grid sm:grid-cols-3 gap-6 mb-10">
              <div className="text-center p-6 rounded-2xl bg-secondary/50 border border-border">
                <p className="text-muted-foreground text-sm font-semibold mb-1">Final Grade</p>
                <p className="text-4xl font-black text-primary">{studentResult.grade}</p>
              </div>
              <div className="text-center p-6 rounded-2xl bg-secondary/50 border border-border">
                <p className="text-muted-foreground text-sm font-semibold mb-1">Percentage</p>
                <p className="text-4xl font-black text-accent">{studentResult.percentage}%</p>
              </div>
              <div className="text-center p-6 rounded-2xl bg-secondary/50 border border-border flex flex-col items-center justify-center">
                <CheckCircle2 className="h-8 w-8 text-green-500 mb-2" />
                <p className="text-sm font-bold text-green-600 dark:text-green-400">{studentResult.status}</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold border-b pb-2">Detailed Marks</h3>
              <div className="space-y-3">
                {studentResult.subjects.map((sub, idx) => (
                  <motion.div 
                    key={sub.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 + idx * 0.1 }}
                    className="flex justify-between items-center p-3 rounded-lg hover:bg-secondary/50 transition-colors"
                  >
                    <span className="font-medium text-foreground">{sub.name}</span>
                    <div className="flex items-center gap-4">
                      <div className="h-2 w-24 sm:w-48 bg-secondary rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-primary to-accent" 
                          style={{ width: `${(sub.marks / sub.total) * 100}%` }}
                        />
                      </div>
                      <span className="font-bold min-w-[60px] text-right">
                        {sub.marks} <span className="text-muted-foreground text-sm font-normal">/ {sub.total}</span>
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-10 pt-6 border-t flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-primary text-primary-foreground shadow-lg hover:shadow-xl w-full sm:w-auto">
                <Download className="mr-2 h-4 w-4" /> Download Certificate
              </Button>
              <Button variant="outline" className="w-full sm:w-auto glass">
                <Share2 className="mr-2 h-4 w-4" /> Share Result
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
