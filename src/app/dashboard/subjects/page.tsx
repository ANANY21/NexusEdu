"use client";

import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function SubjectsPage() {
  const subjects = [
    { name: "Mathematics", code: "MAT-101", teacher: "Mr. Smith", students: 120 },
    { name: "Physics", code: "PHY-101", teacher: "Mrs. Davis", students: 110 },
    { name: "Chemistry", code: "CHE-101", teacher: "Dr. Brown", students: 105 },
    { name: "English", code: "ENG-101", teacher: "Ms. Wilson", students: 140 },
    { name: "Computer Science", code: "CS-101", teacher: "Mr. Taylor", students: 95 },
  ];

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
            <BookOpen className="h-8 w-8 text-primary" />
            <h2 className="text-3xl font-bold tracking-tight text-foreground">Subjects</h2>
          </div>
          <p className="text-muted-foreground mt-1">
            Manage all academic subjects and course assignments.
          </p>
        </motion.div>
      </div>

      {/* Subjects Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject, index) => (
          <motion.div
            key={subject.code}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <Card className="glass relative overflow-hidden group hover:border-primary/50 transition-colors">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">{subject.name}</CardTitle>
                    <CardDescription className="font-mono mt-1">{subject.code}</CardDescription>
                  </div>
                  <div className="h-10 w-10 bg-secondary rounded-full flex items-center justify-center">
                    <BookOpen className="h-5 w-5 text-primary" />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Teacher</span>
                  <span className="font-medium text-foreground">{subject.teacher}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Enrolled Students</span>
                  <span className="font-medium text-foreground">{subject.students}</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
