"use client";

import { motion } from "framer-motion";
import { Download, Award, TrendingUp, Calendar, ArrowRight } from "lucide-react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer
} from "recharts";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getStudentMarks } from "@/actions/dashboard.actions";
import { useEffect, useState } from "react";

const subjects = [
  { name: "Mathematics", marks: 95, total: 100, color: "bg-blue-500" },
  { name: "Physics", marks: 88, total: 100, color: "bg-purple-500" },
  { name: "Chemistry", marks: 92, total: 100, color: "bg-teal-500" },
  { name: "English", marks: 85, total: 100, color: "bg-amber-500" },
  { name: "Computer Science", marks: 98, total: 100, color: "bg-rose-500" },
];

const performanceData = [
  { term: "Term 1", score: 85 },
  { term: "Term 2", score: 88 },
  { term: "Term 3", score: 92 },
  { term: "Finals", score: 96 },
];

export default function StudentPanel() {
  const [loading, setLoading] = useState(true);
  const [studentData, setStudentData] = useState<any>(null);

  useEffect(() => {
    async function loadData() {
      const res = await getStudentMarks();
      if (res.success) {
        setStudentData(res.data);
      }
      setLoading(false);
    }
    loadData();
  }, []);

  const dynamicSubjects = studentData?.marks || subjects;
  const dynamicAvg = studentData?.averageScore || 91.6;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Academic Results</h2>
          <p className="text-muted-foreground mt-1">
            View your latest performance, subject-wise marks, and download reports.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Button className="group bg-primary text-primary-foreground shadow-lg shadow-primary/30">
            <Download className="mr-2 h-4 w-4" />
            Download PDF Report
            <ArrowRight className="ml-2 h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
          </Button>
        </motion.div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Highlight Cards (GPA & Rank) */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="glass relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10 border-primary/20">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Award className="h-24 w-24" />
              </div>
              <CardHeader>
                <CardTitle className="text-lg">Overall Performance</CardTitle>
                <CardDescription>Current Academic Year</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-end gap-2">
                  <span className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                    {dynamicAvg}%
                  </span>
                  <span className="text-muted-foreground mb-1 font-medium">/ 100%</span>
                </div>
                <div className="mt-4 inline-flex items-center rounded-full bg-green-500/10 px-2.5 py-0.5 text-xs font-semibold text-green-600 dark:text-green-400">
                  <TrendingUp className="mr-1 h-3 w-3" />
                  +4.2% from last term
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Key Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center p-3 rounded-lg bg-secondary/50">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/20 p-2 rounded-md"><Award className="h-4 w-4 text-primary" /></div>
                    <span className="font-medium">Class Rank</span>
                  </div>
                  <span className="font-bold text-lg">3rd</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-secondary/50">
                  <div className="flex items-center gap-3">
                    <div className="bg-accent/20 p-2 rounded-md"><Calendar className="h-4 w-4 text-accent" /></div>
                    <span className="font-medium">Attendance</span>
                  </div>
                  <span className="font-bold text-lg">98%</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Subject Wise Progress */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="h-full"
          >
            <Card className="h-full flex flex-col">
              <CardHeader>
                <CardTitle>Subject-wise Marks</CardTitle>
                <CardDescription>Detailed breakdown of your current term scores</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 space-y-6">
                {dynamicSubjects.map((subject: any, index: number) => {
                  const marks = subject.score || subject.marks;
                  const total = subject.total || 100;
                  const color = subject.color || "bg-primary";
                  return (
                  <div key={subject.name || subject.subject} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{subject.name || subject.subject}</span>
                      <span className="text-sm font-bold">{marks}/{total}</span>
                    </div>
                    <div className="h-3 w-full bg-secondary rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(marks / total) * 100}%` }}
                        transition={{ duration: 1, delay: 0.5 + index * 0.1, ease: "easeOut" }}
                        className={`h-full rounded-full ${color}`}
                      />
                    </div>
                  </div>
                )})}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Chart Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Term over Term Growth</CardTitle>
            <CardDescription>Your progression throughout the academic year</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="opacity-10" />
                <XAxis dataKey="term" stroke="currentColor" className="text-sm opacity-60" tickLine={false} axisLine={false} />
                <YAxis stroke="currentColor" className="text-sm opacity-60" tickLine={false} axisLine={false} domain={[0, 100]} />
                <RechartsTooltip 
                  cursor={{ fill: 'currentColor', opacity: 0.05 }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar 
                  dataKey="score" 
                  fill="var(--primary)" 
                  radius={[6, 6, 0, 0]} 
                  maxBarSize={60}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
