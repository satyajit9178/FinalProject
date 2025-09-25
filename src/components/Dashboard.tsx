import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GraduationCap, Users, BookOpen, BarChart3, Settings, Upload, PlayCircle } from "lucide-react";
import TeacherDashboard from "./TeacherDashboard";
import StudentDashboard from "./StudentDashboard";

type UserRole = "teacher" | "student";

const Dashboard = () => {
  const [userRole, setUserRole] = useState<UserRole>("teacher");
  const [activeClass, setActiveClass] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-muted/30 to-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-primary rounded-lg">
                <GraduationCap className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">EduConnect</h1>
                <p className="text-sm text-muted-foreground">Smart Classroom Platform</p>
              </div>
            </div>
            
            {/* Role Switcher */}
            <div className="flex items-center gap-3">
              <Badge variant={userRole === "teacher" ? "default" : "secondary"}>
                {userRole === "teacher" ? "Teacher Mode" : "Student Mode"}
              </Badge>
              <Button
                variant="outline"
                onClick={() => setUserRole(userRole === "teacher" ? "student" : "teacher")}
                className="gap-2"
              >
                {userRole === "teacher" ? <Users className="h-4 w-4" /> : <GraduationCap className="h-4 w-4" />}
                Switch to {userRole === "teacher" ? "Student" : "Teacher"}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {userRole === "teacher" ? (
          <TeacherDashboard activeClass={activeClass} setActiveClass={setActiveClass} />
        ) : (
          <StudentDashboard activeClass={activeClass} setActiveClass={setActiveClass} />
        )}
      </main>
    </div>
  );
};

export default Dashboard;