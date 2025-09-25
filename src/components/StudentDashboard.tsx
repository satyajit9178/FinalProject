import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BookOpen, 
  Users, 
  Clock, 
  CheckCircle, 
  Search,
  Play,
  FileText,
  Award
} from "lucide-react";
import QuizPlayer from "./QuizPlayer";
import { useToast } from "@/hooks/use-toast";

interface StudentDashboardProps {
  activeClass: string | null;
  setActiveClass: (classId: string | null) => void;
}

const StudentDashboard = ({ activeClass, setActiveClass }: StudentDashboardProps) => {
  const [joinCode, setJoinCode] = useState("");
  const [enrolledClasses] = useState([
    { id: "math-101", name: "Mathematics 101", teacher: "Dr. Smith", status: "active", progress: 75 },
    { id: "science-202", name: "Physics Fundamentals", teacher: "Prof. Johnson", status: "scheduled", progress: 45 },
  ]);
  const { toast } = useToast();

  const joinClass = () => {
    if (!joinCode.trim()) return;
    
    setActiveClass(joinCode);
    toast({
      title: "Joined Class",
      description: "You've successfully joined the class session.",
    });
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-secondary rounded-2xl p-8 text-secondary-foreground">
        <h2 className="text-3xl font-bold mb-2">Ready to Learn?</h2>
        <p className="text-secondary-foreground/80 text-lg">
          Join classes, access materials, and track your progress.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Enrolled Classes</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {enrolledClasses.length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Sessions</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">
              {enrolledClasses.filter(c => c.status === "active").length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed Quizzes</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">7</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Score</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-secondary">85%</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="join" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="join">Join Class</TabsTrigger>
          <TabsTrigger value="classes">My Classes</TabsTrigger>
          <TabsTrigger value="materials">Materials</TabsTrigger>
          <TabsTrigger value="quiz">Take Quiz</TabsTrigger>
        </TabsList>
        
        <TabsContent value="join" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Join a Class</CardTitle>
              <CardDescription>Enter the class code provided by your teacher</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Enter class code..."
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && joinClass()}
                />
                <Button onClick={joinClass} className="gap-2">
                  <Search className="h-4 w-4" />
                  Join Class
                </Button>
              </div>
              
              {activeClass && (
                <Card className="border-success/50 bg-success/5">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2 text-success">
                      <CheckCircle className="h-5 w-5" />
                      <span className="font-medium">Connected to class: {activeClass}</span>
                    </div>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="classes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>My Classes</CardTitle>
              <CardDescription>View your enrolled classes and progress</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4">
                {enrolledClasses.map((classItem) => (
                  <div
                    key={classItem.id}
                    className="flex items-center justify-between p-4 border rounded-lg bg-gradient-card"
                  >
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="font-semibold">{classItem.name}</h3>
                        <Badge 
                          variant={classItem.status === "active" ? "default" : "secondary"}
                          className="gap-1"
                        >
                          {classItem.status === "active" ? (
                            <CheckCircle className="h-3 w-3" />
                          ) : (
                            <Clock className="h-3 w-3" />
                          )}
                          {classItem.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Teacher: {classItem.teacher}
                      </p>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${classItem.progress}%` }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Progress: {classItem.progress}%
                      </p>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Button 
                        variant={classItem.status === "active" ? "default" : "secondary"}
                        size="sm"
                        className="gap-2"
                      >
                        <Play className="h-4 w-4" />
                        {classItem.status === "active" ? "Join Live" : "View"}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="materials">
          <Card>
            <CardHeader>
              <CardTitle>Course Materials</CardTitle>
              <CardDescription>Access slides, documents, and resources</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="h-12 w-12 mx-auto mb-4" />
                <p>No materials available yet</p>
                <p className="text-sm mt-2">Materials will appear here when teachers upload them</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="quiz">
          <QuizPlayer />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default StudentDashboard;