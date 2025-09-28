import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlayCircle, Users, Plus, Clock, CheckCircle } from "lucide-react";
import api from "../lib/api";

// Define the shape of a Class object from the backend
interface Class {
  _id: string;
  name: string;
  students: string[];
  status: "active" | "scheduled";
  classCode: string;
}

const TeacherDashboard = () => {
  const [classes, setClasses] = useState<Class[]>([]);
  const [newClassName, setNewClassName] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // This useEffect hook is now correct. The empty array [] at the end
  // ensures it runs ONLY ONCE when the component first loads.
  useEffect(() => {
    const fetchClasses = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const res = await api.get('/classes');
        setClasses(res.data);
      } catch (err) {
        setError("Failed to fetch your classes. Please try refreshing the page.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchClasses();
  }, []); // <-- This empty array is the critical part of the fix.

  const createClass = async () => {
    if (!newClassName.trim()) return;
    try {
      const res = await api.post('/classes', { name: newClassName });
      setClasses([res.data, ...classes]); // Add the new class to the top of the list
      setNewClassName("");
    } catch (err) {
      setError("Failed to create the class. Please try again.");
    }
  };

  const startClass = async (classId: string) => {
    try {
        await api.post(`/classes/${classId}/start`);
        // Refetch the class list to show the updated status
        const res = await api.get('/classes');
        setClasses(res.data);
    } catch (err) {
        setError("Failed to start the class session.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-2xl p-8">
        <h2 className="text-3xl font-bold mb-2">Teacher Dashboard</h2>
        <p className="opacity-80 text-lg">Manage your classes and student engagement.</p>
      </div>

      <Tabs defaultValue="classes" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="classes">My Classes</TabsTrigger>
          <TabsTrigger value="upload" disabled>Upload Content</TabsTrigger>
          <TabsTrigger value="quiz" disabled>Create Quiz</TabsTrigger>
          <TabsTrigger value="analytics" disabled>Analytics</TabsTrigger>
        </TabsList>
        
        <TabsContent value="classes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Class Management</CardTitle>
              <CardDescription>Create new classes and manage existing ones.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input placeholder="Enter new class name..." value={newClassName} onChange={(e) => setNewClassName(e.target.value)} onKeyPress={(e) => e.key === "Enter" && createClass()} />
                <Button onClick={createClass} className="gap-2"><Plus className="h-4 w-4" />Create Class</Button>
              </div>
              
              {error && <p className="text-destructive text-center py-4">{error}</p>}
              
              <div className="grid gap-4 pt-4">
                {isLoading ? (
                  <p className="text-center text-muted-foreground py-8">Loading your classes...</p>
                ) : classes.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">You haven't created any classes yet. Create one above to get started!</p>
                ) : (
                  classes.map((classItem) => (
                    <div key={classItem._id} className="flex items-center justify-between p-4 border rounded-lg bg-card">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <h3 className="font-semibold">{classItem.name}</h3>
                          <Badge variant={classItem.status === "active" ? "default" : "secondary"} className="gap-1">
                            {classItem.status === "active" ? <CheckCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                            {classItem.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{classItem.students.length} students enrolled</p>
                        <p className="text-sm font-mono bg-muted px-2 py-1 rounded-md inline-block">Code: {classItem.classCode}</p>
                      </div>
                      <div className="flex gap-2">
                        {classItem.status !== "active" && (
                          <Button onClick={() => startClass(classItem._id)} className="gap-2"><PlayCircle className="h-4 w-4" />Start Class</Button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TeacherDashboard;