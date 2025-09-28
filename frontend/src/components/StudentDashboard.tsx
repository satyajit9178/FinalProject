import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Clock, CheckCircle, Search, Play } from "lucide-react";
import api from "../lib/api";

// Define the shape of an Enrolled Class object from the backend
interface EnrolledClass {
  _id: string;
  name: string;
  teacher: { username: string };
  status: "active" | "scheduled";
}

const StudentDashboard = () => {
  const [joinCode, setJoinCode] = useState("");
  const [enrolledClasses, setEnrolledClasses] = useState<EnrolledClass[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEnrolledClasses = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await api.get('/classes');
      setEnrolledClasses(res.data);
    } catch (err) {
      setError("Failed to fetch your enrolled classes.");
    } finally {
      setIsLoading(false);
    }
  };

  // This useEffect hook is now correct. The empty array [] at the end
  // ensures it runs ONLY ONCE when the component first loads.
  useEffect(() => {
    fetchEnrolledClasses();
  }, []); // <-- This empty array is the critical part of the fix.

  const joinClass = async () => {
    if (!joinCode.trim()) return;
    try {
      setError(null);
      await api.post('/classes/join', { classCode: joinCode });
      setJoinCode("");
      fetchEnrolledClasses(); // Refresh the list of classes after successfully joining
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to join class. Please check the code and try again.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-primary-foreground rounded-2xl p-8">
        <h2 className="text-3xl font-bold mb-2">Ready to Learn?</h2>
        <p className="opacity-80 text-lg">Join classes and track your progress.</p>
      </div>

      <Tabs defaultValue="classes" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="classes">My Classes</TabsTrigger>
          <TabsTrigger value="join">Join a Class</TabsTrigger>
        </TabsList>
        
        <TabsContent value="join" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Join a New Class</CardTitle>
              <CardDescription>Enter the class code provided by your teacher.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input placeholder="Enter class code..." value={joinCode} onChange={(e) => setJoinCode(e.target.value.toUpperCase())} onKeyPress={(e) => e.key === "Enter" && joinClass()} />
                <Button onClick={joinClass} className="gap-2"><Search className="h-4 w-4" />Join Class</Button>
              </div>
              {error && <p className="text-destructive text-center pt-2">{error}</p>}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="classes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>My Enrolled Classes</CardTitle>
              <CardDescription>Here are all the classes you have joined.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4">
                {isLoading ? (
                    <p className="text-center text-muted-foreground py-8">Loading your classes...</p>
                ) : enrolledClasses.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">You haven't joined any classes yet. Go to the "Join a Class" tab!</p>
                ) : (
                  enrolledClasses.map((classItem) => (
                    <div key={classItem._id} className="flex items-center justify-between p-4 border rounded-lg bg-card">
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <h3 className="font-semibold">{classItem.name}</h3>
                          <Badge variant={classItem.status === "active" ? "default" : "secondary"} className="gap-1">
                            {classItem.status === "active" ? <CheckCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                            {classItem.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">Teacher: {classItem.teacher.username}</p>
                      </div>
                      <Button variant={classItem.status === "active" ? "default" : "secondary"} size="sm" className="gap-2">
                        <Play className="h-4 w-4" />
                        {classItem.status === "active" ? "Join Live" : "View Class"}
                      </Button>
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

export default StudentDashboard;