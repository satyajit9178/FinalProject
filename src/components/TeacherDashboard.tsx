import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  PlayCircle, 
  Upload, 
  Users, 
  BookOpen, 
  BarChart3, 
  Plus,
  FileText,
  Clock,
  CheckCircle 
} from "lucide-react";
import SlideUpload from "./SlideUpload";
import QuizCreator from "./QuizCreator";
import { useToast } from "@/hooks/use-toast";

interface TeacherDashboardProps {
  activeClass: string | null;
  setActiveClass: (classId: string | null) => void;
}

const TeacherDashboard = ({ activeClass, setActiveClass }: TeacherDashboardProps) => {
  const [classes, setClasses] = useState([
    { id: "math-101", name: "Mathematics 101", students: 24, status: "active" },
    { id: "science-202", name: "Physics Fundamentals", students: 18, status: "scheduled" },
  ]);
  const [newClassName, setNewClassName] = useState("");
  const { toast } = useToast();

  const startClass = (classId: string) => {
    setActiveClass(classId);
    toast({
      title: "Class Started",
      description: "Students can now join your class session.",
    });
  };

  const createClass = () => {
    if (!newClassName.trim()) return;
    
    const newClass = {
      id: newClassName.toLowerCase().replace(/\s+/g, "-"),
      name: newClassName,
      students: 0,
      status: "scheduled" as const,
    };
    
    setClasses([...classes, newClass]);
    setNewClassName("");
    toast({
      title: "Class Created",
      description: `${newClassName} has been created successfully.`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-hero rounded-2xl p-8 text-primary-foreground">
        <h2 className="text-3xl font-bold mb-2">Welcome Back, Teacher!</h2>
        <p className="text-primary-foreground/80 text-lg">
          Manage your classes, upload content, and track student progress.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Classes</CardTitle>
            <PlayCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {classes.filter(c => c.status === "active").length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-secondary">
              {classes.reduce((sum, c) => sum + c.students, 0)}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Content Uploaded</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">12</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Quizzes Created</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">8</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="classes" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="classes">My Classes</TabsTrigger>
          <TabsTrigger value="upload">Upload Content</TabsTrigger>
          <TabsTrigger value="quiz">Create Quiz</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>
        
        <TabsContent value="classes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Class Management</CardTitle>
              <CardDescription>Start classes and manage your students</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Create New Class */}
              <div className="flex gap-2">
                <Input
                  placeholder="Enter class name..."
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && createClass()}
                />
                <Button onClick={createClass} className="gap-2">
                  <Plus className="h-4 w-4" />
                  Create Class
                </Button>
              </div>
              
              {/* Class List */}
              <div className="grid gap-4">
                {classes.map((classItem) => (
                  <div
                    key={classItem.id}
                    className="flex items-center justify-between p-4 border rounded-lg bg-gradient-card"
                  >
                    <div className="space-y-1">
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
                        {classItem.students} students enrolled
                      </p>
                    </div>
                    <div className="flex gap-2">
                      {classItem.status !== "active" ? (
                        <Button
                          onClick={() => startClass(classItem.id)}
                          className="gap-2"
                        >
                          <PlayCircle className="h-4 w-4" />
                          Start Class
                        </Button>
                      ) : (
                        <Button variant="secondary" disabled>
                          Class Active
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="upload">
          <SlideUpload />
        </TabsContent>
        
        <TabsContent value="quiz">
          <QuizCreator />
        </TabsContent>
        
        <TabsContent value="analytics">
          <Card>
            <CardHeader>
              <CardTitle>Student Analytics</CardTitle>
              <CardDescription>Track student progress and performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-muted-foreground">
                <BarChart3 className="h-12 w-12 mx-auto mb-4" />
                <p>Analytics dashboard coming soon...</p>
                <p className="text-sm mt-2">View student quiz results and engagement metrics</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TeacherDashboard;