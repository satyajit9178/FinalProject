import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  PlayCircle, 
  CheckCircle, 
  Clock,
  Award,
  RotateCcw,
  ArrowLeft,
  ArrowRight,
  Brain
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
  timeLimit?: number;
  aiGenerated?: boolean;
}

interface QuizResult {
  quizId: string;
  score: number;
  answers: number[];
  completedAt: Date;
}

const QuizPlayer = () => {
  const [availableQuizzes] = useState<Quiz[]>([
    {
      id: "quiz-1",
      title: "Linear Equations Basics",
      description: "Test your understanding of linear equation fundamentals",
      timeLimit: 10,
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
        },
        {
          id: "q3",
          question: "What does the slope of a line represent?",
          options: ["The y-intercept", "The rate of change", "The x-intercept", "The area under the curve"],
          correctAnswer: 1,
        }
      ],
    },
    {
      id: "quiz-2", 
      title: "AI Practice: Your Weak Areas",
      description: "Personalized questions based on your previous performance",
      aiGenerated: true,
      questions: [
        {
          id: "q1",
          question: "You struggled with this concept: Which method is best for graphing linear equations?",
          options: ["Plot random points", "Find slope and y-intercept", "Use only the x-axis", "Estimate the line"],
          correctAnswer: 1,
        },
        {
          id: "q2",
          question: "Practice problem: Solve for x in 2x + 5 = 13",
          options: ["x = 4", "x = 9", "x = 6", "x = 3"],
          correctAnswer: 0,
        }
      ],
    }
  ]);

  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [quizResults, setQuizResults] = useState<QuizResult[]>([]);
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const { toast } = useToast();

  const startQuiz = (quiz: Quiz) => {
    setCurrentQuiz(quiz);
    setCurrentQuestion(0);
    setSelectedAnswers(new Array(quiz.questions.length).fill(-1));
    setShowResult(false);
    setTimeRemaining(quiz.timeLimit ? quiz.timeLimit * 60 : null);
    
    toast({
      title: "Quiz Started",
      description: `Good luck with ${quiz.title}!`,
    });
  };

  const selectAnswer = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuiz && currentQuestion < currentQuiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const submitQuiz = () => {
    if (!currentQuiz) return;

    const correctAnswers = selectedAnswers.reduce((count, answer, index) => {
      return answer === currentQuiz.questions[index].correctAnswer ? count + 1 : count;
    }, 0);

    const score = Math.round((correctAnswers / currentQuiz.questions.length) * 100);

    const result: QuizResult = {
      quizId: currentQuiz.id,
      score,
      answers: selectedAnswers,
      completedAt: new Date(),
    };

    setQuizResults(prev => [...prev, result]);
    setShowResult(true);
    setTimeRemaining(null);

    toast({
      title: "Quiz Completed!",
      description: `You scored ${score}% (${correctAnswers}/${currentQuiz.questions.length})`,
    });
  };

  const retakeQuiz = () => {
    if (currentQuiz) {
      startQuiz(currentQuiz);
    }
  };

  const exitQuiz = () => {
    setCurrentQuiz(null);
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setShowResult(false);
    setTimeRemaining(null);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // Quiz Selection Screen
  if (!currentQuiz) {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Available Quizzes</CardTitle>
            <CardDescription>Test your knowledge and track your progress</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {availableQuizzes.map((quiz) => (
                <div key={quiz.id} className="flex items-center justify-between p-4 border rounded-lg bg-gradient-card">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold">{quiz.title}</h3>
                      {quiz.aiGenerated && (
                        <Badge variant="outline" className="gap-1">
                          <Brain className="h-3 w-3" />
                          AI Generated
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{quiz.description}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{quiz.questions.length} questions</span>
                      {quiz.timeLimit && (
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {quiz.timeLimit} minutes
                        </span>
                      )}
                    </div>
                  </div>
                  <Button onClick={() => startQuiz(quiz)} className="gap-2">
                    <PlayCircle className="h-4 w-4" />
                    Start Quiz
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Previous Results */}
        {quizResults.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Recent Results</CardTitle>
              <CardDescription>Your quiz performance history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {quizResults.slice(-5).reverse().map((result, index) => {
                  const quiz = availableQuizzes.find(q => q.id === result.quizId);
                  return (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{quiz?.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          {result.completedAt.toLocaleDateString()}
                        </p>
                      </div>
                      <Badge 
                        variant={result.score >= 80 ? "default" : result.score >= 60 ? "secondary" : "outline"}
                        className="gap-1"
                      >
                        <Award className="h-3 w-3" />
                        {result.score}%
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    );
  }

  // Quiz Result Screen
  if (showResult && currentQuiz) {
    const lastResult = quizResults[quizResults.length - 1];
    const correctCount = selectedAnswers.reduce((count, answer, index) => {
      return answer === currentQuiz.questions[index].correctAnswer ? count + 1 : count;
    }, 0);

    return (
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2">
            <CheckCircle className="h-6 w-6 text-success" />
            Quiz Complete!
          </CardTitle>
          <CardDescription>{currentQuiz.title}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">{lastResult.score}%</div>
            <p className="text-muted-foreground">
              You got {correctCount} out of {currentQuiz.questions.length} questions correct
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold">Review Answers:</h3>
            {currentQuiz.questions.map((question, index) => {
              const userAnswer = selectedAnswers[index];
              const isCorrect = userAnswer === question.correctAnswer;
              
              return (
                <div key={question.id} className="p-4 border rounded-lg">
                  <div className="flex items-start gap-3">
                    {isCorrect ? (
                      <CheckCircle className="h-5 w-5 text-success mt-0.5" />
                    ) : (
                      <div className="h-5 w-5 bg-destructive rounded-full mt-0.5" />
                    )}
                    <div className="flex-1">
                      <h4 className="font-medium mb-2">{question.question}</h4>
                      <div className="text-sm space-y-1">
                        <p className={isCorrect ? "text-success" : "text-destructive"}>
                          Your answer: {question.options[userAnswer]}
                        </p>
                        {!isCorrect && (
                          <p className="text-success">
                            Correct answer: {question.options[question.correctAnswer]}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex gap-3 justify-center">
            <Button onClick={retakeQuiz} variant="outline" className="gap-2">
              <RotateCcw className="h-4 w-4" />
              Retake Quiz
            </Button>
            <Button onClick={exitQuiz}>
              Back to Quizzes
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Quiz Taking Screen
  const question = currentQuiz.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / currentQuiz.questions.length) * 100;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>{currentQuiz.title}</CardTitle>
            <CardDescription>
              Question {currentQuestion + 1} of {currentQuiz.questions.length}
            </CardDescription>
          </div>
          {timeRemaining !== null && (
            <Badge variant="outline" className="gap-1">
              <Clock className="h-3 w-3" />
              {formatTime(timeRemaining)}
            </Badge>
          )}
        </div>
        <Progress value={progress} className="w-full" />
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-4">{question.question}</h3>
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => selectAnswer(index)}
                className={`w-full p-4 text-left border rounded-lg transition-all hover:border-primary/50 ${
                  selectedAnswers[currentQuestion] === index
                    ? "border-primary bg-primary/5"
                    : "border-border"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full border-2 ${
                    selectedAnswers[currentQuestion] === index
                      ? "border-primary bg-primary"
                      : "border-muted-foreground"
                  }`} />
                  <span>{option}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={prevQuestion}
            disabled={currentQuestion === 0}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Previous
          </Button>

          <Button onClick={exitQuiz} variant="ghost">
            Exit Quiz
          </Button>

          {currentQuestion === currentQuiz.questions.length - 1 ? (
            <Button 
              onClick={submitQuiz}
              disabled={selectedAnswers[currentQuestion] === -1}
              className="gap-2"
            >
              <CheckCircle className="h-4 w-4" />
              Submit Quiz
            </Button>
          ) : (
            <Button
              onClick={nextQuestion}
              disabled={selectedAnswers[currentQuestion] === -1}
              className="gap-2"
            >
              Next
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default QuizPlayer;