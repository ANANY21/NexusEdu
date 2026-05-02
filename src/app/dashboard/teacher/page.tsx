"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Plus, Filter, MoreHorizontal, FileEdit, Trash2 } from "lucide-react";
import { useEffect } from "react";
import { getTeacherStudents } from "@/actions/teacher.actions";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const studentsData = [
  { id: "S1001", name: "Alice Johnson", class: "10-A", subject: "Mathematics", marks: 95 },
  { id: "S1002", name: "Bob Smith", class: "10-A", subject: "Mathematics", marks: 78 },
  { id: "S1003", name: "Charlie Davis", class: "10-B", subject: "Mathematics", marks: 88 },
  { id: "S1004", name: "Diana Prince", class: "10-A", subject: "Mathematics", marks: 92 },
  { id: "S1005", name: "Ethan Hunt", class: "10-B", subject: "Mathematics", marks: 65 },
];

export default function TeacherPanel() {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [studentsList, setStudentsList] = useState<any[]>(studentsData);

  useEffect(() => {
    async function loadData() {
      const res = await getTeacherStudents();
      if (res.success && res.data) {
        setStudentsList(res.data);
      }
      setLoading(false);
    }
    loadData();
  }, []);

  const filteredStudents = studentsList.filter(
    (s) => s.name.toLowerCase().includes(search.toLowerCase()) || s.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Teacher Portal</h2>
          <p className="text-muted-foreground mt-1">
            Manage your classes, update marks, and view student performance.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex gap-2"
        >
          <Button variant="outline" className="glass hover:bg-accent/10">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button className="bg-primary text-primary-foreground shadow-lg shadow-primary/30">
            <Plus className="mr-2 h-4 w-4" />
            Add Marks
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Class Data</CardTitle>
            <CardDescription>Recent marks entry for Mathematics</CardDescription>
            <div className="mt-4 relative max-w-sm">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search students..."
                className="pl-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border border-border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-muted-foreground uppercase bg-secondary/50">
                    <tr>
                      <th className="px-6 py-4 font-medium">Student ID</th>
                      <th className="px-6 py-4 font-medium">Name</th>
                      <th className="px-6 py-4 font-medium">Class</th>
                      <th className="px-6 py-4 font-medium">Marks</th>
                      <th className="px-6 py-4 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredStudents.length > 0 ? (
                      filteredStudents.map((student, index) => (
                        <motion.tr 
                          key={student.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          className="hover:bg-accent/5 transition-colors group"
                        >
                          <td className="px-6 py-4 font-medium">{student.id}</td>
                          <td className="px-6 py-4">{student.name}</td>
                          <td className="px-6 py-4">
                            <span className="bg-secondary text-secondary-foreground px-2 py-1 rounded-md text-xs font-semibold">
                              {student.class}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`font-bold ${student.marks >= 90 ? 'text-green-500' : student.marks >= 75 ? 'text-primary' : 'text-orange-500'}`}>
                              {student.marks}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                                <FileEdit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </motion.tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">
                          No students found matching your search.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
