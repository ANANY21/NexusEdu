"use client";

import { motion } from "framer-motion";
import { Users, BookOpen, GraduationCap, TrendingUp, Trophy } from "lucide-react";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar
} from "recharts";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { getDashboardStats } from "@/actions/dashboard.actions";
import { useEffect, useState } from "react";

const performanceData = [
  { month: "Jan", score: 65 },
  { month: "Feb", score: 70 },
  { month: "Mar", score: 68 },
  { month: "Apr", score: 75 },
  { month: "May", score: 82 },
  { month: "Jun", score: 85 },
];

const subjectData = [
  { subject: "Maths", avg: 78 },
  { subject: "Science", avg: 82 },
  { subject: "English", avg: 75 },
  { subject: "History", avg: 88 },
  { subject: "Art", avg: 92 },
];

const stats = [
  { title: "Total Students", value: "1,248", icon: Users, trend: "+12% from last month" },
  { title: "Average Score", value: "81.4%", icon: Trophy, trend: "+2.4% from last month" },
  { title: "Pass Percentage", value: "94.2%", icon: GraduationCap, trend: "+1.2% from last month" },
  { title: "Active Subjects", value: "24", icon: BookOpen, trend: "Same as last month" },
];

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [statsData, setStatsData] = useState<any>(null);

  useEffect(() => {
    async function loadStats() {
      const res = await getDashboardStats();
      if (res.success) {
        setStatsData(res.stats);
      }
      setLoading(false);
    }
    loadStats();
  }, []);

  const dynamicStats = [
    { title: "Total Students", value: statsData?.totalStudents || 0, icon: Users, trend: "+12% from last month" },
    { title: "Average Score", value: `${statsData?.averageScore || 0}%`, icon: Trophy, trend: "+2.4% from last month" },
    { title: "Pass Percentage", value: `${statsData?.passPercentage || 0}%`, icon: GraduationCap, trend: "+1.2% from last month" },
    { title: "Active Subjects", value: statsData?.activeSubjects || 0, icon: BookOpen, trend: "Same as last month" },
  ];
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Overview</h2>
          <p className="text-muted-foreground">
            Welcome back, Admin. Here's what's happening with your institution today.
          </p>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {dynamicStats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="hover:-translate-y-1 hover:shadow-xl transition-all duration-300 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <stat.icon className="h-5 w-5" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1 flex items-center">
                  {stat.trend.includes("+") && <TrendingUp className="h-3 w-3 mr-1 text-green-500" />}
                  {stat.trend}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Line Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card className="h-[400px] flex flex-col">
            <CardHeader>
              <CardTitle>Performance Trends</CardTitle>
              <CardDescription>Average institution score over time</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 pb-6">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="opacity-10" />
                  <XAxis dataKey="month" stroke="currentColor" className="text-xs opacity-50" tickLine={false} axisLine={false} />
                  <YAxis stroke="currentColor" className="text-xs opacity-50" tickLine={false} axisLine={false} />
                  <RechartsTooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    stroke="var(--primary)" 
                    strokeWidth={4}
                    dot={{ r: 4, strokeWidth: 2 }}
                    activeDot={{ r: 6, strokeWidth: 0 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Bar Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Card className="h-[400px] flex flex-col">
            <CardHeader>
              <CardTitle>Subject-wise Averages</CardTitle>
              <CardDescription>Average scores across top subjects</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 pb-6">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={subjectData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="opacity-10" />
                  <XAxis dataKey="subject" stroke="currentColor" className="text-xs opacity-50" tickLine={false} axisLine={false} />
                  <YAxis stroke="currentColor" className="text-xs opacity-50" tickLine={false} axisLine={false} />
                  <RechartsTooltip 
                    cursor={{ fill: 'currentColor', opacity: 0.05 }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="avg" fill="var(--accent)" radius={[4, 4, 0, 0]} maxBarSize={50} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
