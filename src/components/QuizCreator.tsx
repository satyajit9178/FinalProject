import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, 
  Trash2, 
  Save, 
  Brain,
  CheckCircle,
  Clock,
  Users
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
  status: "draft" | "active" | "completed";
  responses: number;
}

const QuizCreator = () => {
  const [quizzes, setQuizzes] = useState<Quiz[]>([
    {
      id: "quiz-1",
      title: "Linear Equations Basics",
      description: "Test understanding of linear equation fundamentals",
      questions: [
        {
          id: "q1",
          question: "What is the slope-intercept form of a linear equation?",
          options: ["y = mx + b", "ax + by = c", "y = ax² + bx + c", "x + y = 1"],
          correctAnswer: 0,
        },
        {
          id: "q2", 
          question: "In the equation y = 2x + 3, what is the y-intercept?",
          options: ["2", "3", "2x", "y"],
          correctAnswer: 1,
        }
      ],
      status: "active",
      responses: 18,
    }
  ]);

  const [currentQuiz, setCurrentQuiz] = useState<Quiz>({
    id: "",
    title: "",
    description: "", 
    questions: [],
    status: "draft",
    responses: 0,
  });

  const [showNewQuizForm, setShowNewQuizForm] = useState(false);
  const { toast } = useToast();

  const addQuestion = () => {
    const newQuestion: QuizQuestion = {
      id: Math.random().toString(36),
      question: "",
      options: ["", "", "", ""],
      correctAnswer: 0,
    };
    
    setCurrentQuiz(prev => ({
      ...prev,
      questions: [...prev.questions, newQuestion],
    }));
  };

  const updateQuestion = (questionId: string, field: keyof QuizQuestion, value: any) => {
    setCurrentQuiz(prev => ({
      ...prev,
      questions: prev.questions.map(q => 
        q.id === questionId ? { ...q, [field]: value } : q
      ),
    }));
  };

  const updateOption = (questionId: string, optionIndex: number, value: string) => {
    setCurrentQuiz(prev => ({
      ...prev,
      questions: prev.questions.map(q => 
        q.id === questionId 
          ? { ...q, options: q.options.map((opt, idx) => idx === optionIndex ? value : opt) }
          : q
      ),
    }));
  };

  const removeQuestion = (questionId: string) => {
    setCurrentQuiz(prev => ({
      ...prev,
      questions: prev.questions.filter(q => q.id !== questionId),
    }));
  };

  const saveQuiz = () => {
    if (!currentQuiz.title.trim() || currentQuiz.questions.length === 0) {
      toast({
        title: "Validation Error",
        description: "Please add a title and at least one question.",
        variant: "destructive",
      });
      return;
    }

    const quiz: Quiz = {
      ...currentQuiz,
      id: currentQuiz.id || Math.random().toString(36),
      status: "draft",
    };

    if (currentQuiz.id) {
      setQuizzes(prev => prev.map(q => q.id === quiz.id ? quiz : q));
    } else {
      setQuizzes(prev => [...prev, quiz]);
    }

    setCurrentQuiz({
      id: "",
      title: "",
      description: "",
      questions: [],
      status: "draft", 
      responses: 0,
    });
    setShowNewQuizForm(false);

    toast({
      title: "Quiz Saved",
      description: "Your quiz has been saved successfully.",
    });
  };

  const publishQuiz = (quizId: string) => {
    setQuizzes(prev => prev.map(q => 
      q.id === quizId ? { ...q, status: "active" } : q
    ));
    
    toast({
      title: "Quiz Published",
      description: "Students can now access this quiz.",
    });
  };

  const generateAIQuiz = () => {
    const aiQuestions: QuizQuestion[] = [
      {
        id: Math.random().toString(36),
        question: "What is the primary purpose of graphing linear equations?",
        options: [
          "To visualize the relationship between variables",
          "To make calculations more difficult", 
          "To replace algebraic methods",
          "To confuse students"
        ],
        correctAnswer: 0,
      },
      {
        id: Math.random().toString(36),
        question: "Which method is best for solving a system of linear equations?",
        options: [
          "Guessing randomly",
          "Substitution or elimination method",
          "Using only graphs",
          "Memorizing answers"
        ],
        correctAnswer: 1,
      }
    ];

    setCurrentQuiz(prev => ({
      ...prev,
      title: "AI Generated: Linear Equations Review",
      description: "Auto-generated quiz based on uploaded slide content",
      questions: aiQuestions,
    }));

    toast({
      title: "AI Quiz Generated",
      description: "A quiz has been generated based on your uploaded content.",
    });
  };

  return (
    <div className="space-y-6">
      {/* Existing Quizzes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Created Quizzes
            <div className="flex gap-2">
              <Button onClick={generateAIQuiz} variant="outline" className="gap-2">
                <Brain className="h-4 w-4" />
                AI Generate
              </Button>
              <Button onClick={() => setShowNewQuizForm(true)} className="gap-2">
                <Plus className="h-4 w-4" />
                New Quiz
              </Button>
            </div>
          </CardTitle>
          <CardDescription>Manage your quizzes and view student responses</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {quizzes.map((quiz) => (
              <div key={quiz.id} className="flex items-center justify-between p-4 border rounded-lg bg-gradient-card">
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-semibold">{quiz.title}</h3>
                    <Badge 
                      variant={
                        quiz.status === "active" ? "default" : 
                        quiz.status === "completed" ? "secondary" : "outline"
                      }
                      className="gap-1"
                    >
                      {quiz.status === "active" && <CheckCircle className="h-3 w-3" />}
                      {quiz.status === "draft" && <Clock className="h-3 w-3" />}
                      {quiz.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{quiz.description}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{quiz.questions.length} questions</span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {quiz.responses} responses
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  {quiz.status === "draft" ? (
                    <Button onClick={() => publishQuiz(quiz.id)} size="sm">
                      Publish
                    </Button>
                  ) : (
                    <Button variant="secondary" size="sm">
                      View Results
                    </Button>
                  )}
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setCurrentQuiz(quiz)}
                  >
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quiz Creation Form */}
      {(showNewQuizForm || currentQuiz.questions.length > 0) && (
        <Card>
          <CardHeader>
            <CardTitle>
              {currentQuiz.id ? "Edit Quiz" : "Create New Quiz"}
            </CardTitle>
            <CardDescription>
              Build interactive quizzes to assess student understanding
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Quiz Details */}
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Quiz Title</label>
                <Input
                  placeholder="Enter quiz title..."
                  value={currentQuiz.title}
                  onChange={(e) => setCurrentQuiz(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Description</label>
                <Textarea
                  placeholder="Describe what this quiz covers..."
                  value={currentQuiz.description}
                  onChange={(e) => setCurrentQuiz(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>
            </div>

            {/* Questions */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Questions</h3>
                <Button onClick={addQuestion} size="sm" className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add Question
                </Button>
              </div>

              {currentQuiz.questions.map((question, index) => (
                <Card key={question.id}>
                  <CardContent className="pt-6 space-y-4">
                    <div className="flex items-start gap-2">
                      <span className="text-sm font-medium bg-muted px-2 py-1 rounded">
                        Q{index + 1}
                      </span>
                      <div className="flex-1 space-y-4">
                        <Input
                          placeholder="Enter your question..."
                          value={question.question}
                          onChange={(e) => updateQuestion(question.id, "question", e.target.value)}
                        />
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {question.options.map((option, optionIndex) => (
                            <div key={optionIndex} className="flex items-center gap-2">
                              <input
                                type="radio"
                                name={`correct-${question.id}`}
                                checked={question.correctAnswer === optionIndex}
                                onChange={() => updateQuestion(question.id, "correctAnswer", optionIndex)}
                                className="text-primary"
                              />
                              <Input
                                placeholder={`Option ${optionIndex + 1}...`}
                                value={option}
                                onChange={(e) => updateOption(question.id, optionIndex, e.target.value)}
                                className="flex-1"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeQuestion(question.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Button onClick={saveQuiz} className="gap-2">
                <Save className="h-4 w-4" />
                Save Quiz
              </Button>
              <Button 
                variant="outline" 
                onClick={() => {
                  setShowNewQuizForm(false);
                  setCurrentQuiz({
                    id: "",
                    title: "",
                    description: "",
                    questions: [],
                    status: "draft",
                    responses: 0,
                  });
                }}
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default QuizCreator;
