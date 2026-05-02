"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Server, Database, Activity, Users, Settings } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const systemStats = [
  { label: "System Uptime", value: "99.9%", icon: Activity, color: "text-green-500" },
  { label: "Active Sessions", value: "342", icon: Users, color: "text-primary" },
  { label: "Database Load", value: "12%", icon: Database, color: "text-blue-500" },
  { label: "Server Health", value: "Optimal", icon: Server, color: "text-accent" },
];

export default function AdminPanel() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-8 w-8 text-primary" />
            <h2 className="text-3xl font-bold tracking-tight text-foreground">Admin Control</h2>
          </div>
          <p className="text-muted-foreground mt-1">
            System overview, role management, and global settings.
          </p>
        </motion.div>
      </div>

      {/* System Status */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {systemStats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <Card className="glass relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardContent className="p-6 flex items-center gap-4 relative z-10">
                <div className={`p-3 rounded-xl bg-secondary/80 ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Role Management</CardTitle>
              <CardDescription>Configure access levels for platform users</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-secondary/20">
                <div>
                  <h4 className="font-semibold">Super Administrator</h4>
                  <p className="text-sm text-muted-foreground">Full system access and configuration.</p>
                </div>
                <Button variant="outline" size="sm">Manage</Button>
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-secondary/20">
                <div>
                  <h4 className="font-semibold">Teacher / Faculty</h4>
                  <p className="text-sm text-muted-foreground">Can manage class marks and student data.</p>
                </div>
                <Button variant="outline" size="sm">Manage</Button>
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-secondary/20">
                <div>
                  <h4 className="font-semibold">Student</h4>
                  <p className="text-sm text-muted-foreground">View-only access to personal results.</p>
                </div>
                <Button variant="outline" size="sm">Manage</Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common administrative tasks</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <Button className="h-24 flex-col gap-2 bg-secondary/50 text-foreground hover:bg-secondary border border-border shadow-none">
                <Users className="h-6 w-6 text-primary" />
                Invite New Users
              </Button>
              <Button className="h-24 flex-col gap-2 bg-secondary/50 text-foreground hover:bg-secondary border border-border shadow-none">
                <Database className="h-6 w-6 text-accent" />
                Backup Database
              </Button>
              <Button className="h-24 flex-col gap-2 bg-secondary/50 text-foreground hover:bg-secondary border border-border shadow-none">
                <ShieldCheck className="h-6 w-6 text-green-500" />
                Audit Logs
              </Button>
              <Button className="h-24 flex-col gap-2 bg-secondary/50 text-foreground hover:bg-secondary border border-border shadow-none">
                <Settings className="h-6 w-6 text-muted-foreground" />
                System Settings
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
