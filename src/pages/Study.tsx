import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Plus, X, Play, Pause, RotateCcw, Check } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import meditation from "@/assets/meditation.png";
import booksFlowers from "@/assets/books-flowers.png";
import { useNavigate } from "react-router-dom";

interface Task {
  id: string;
  name: string;
  completed: boolean;
}

const TIMER_OPTIONS = [
  { minutes: 45, label: "45 min" },
  { minutes: 30, label: "30 min" },
  { minutes: 15, label: "15 min" },
  { minutes: 5, label: "5 min" },
];

const Study = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", name: "Task", completed: false },
    { id: "2", name: "Task", completed: false },
    { id: "3", name: "Task", completed: false },
  ]);
  const [newTask, setNewTask] = useState("");
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [selectedTime, setSelectedTime] = useState<number | null>(null);
  const [timeRemaining, setTimeRemaining] = useState<number>(0);
  const [isRunning, setIsRunning] = useState(false);
  const [showBreak, setShowBreak] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  
  // Use ref to track the actual timer duration for when it completes
  const timerDurationRef = useRef<number>(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            setShowBreak(true);
            // Save the completed timer minutes using the ref value
            const completedMinutes = timerDurationRef.current;
            const totalMinutes = parseInt(localStorage.getItem("totalStudyMinutes") || "0");
            localStorage.setItem("totalStudyMinutes", String(totalMinutes + completedMinutes));
            // Award a flower for completing the timer
            const earnedFlowers = JSON.parse(localStorage.getItem("earnedFlowers") || "[]");
            earnedFlowers.push({ id: Date.now(), type: Math.floor(Math.random() * 9), reason: "timer" });
            localStorage.setItem("earnedFlowers", JSON.stringify(earnedFlowers));
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [isRunning, timeRemaining]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}.${secs.toString().padStart(2, "0")}`;
  };

  const startTimer = (minutes: number) => {
    setSelectedTime(minutes);
    timerDurationRef.current = minutes; // Store the duration in ref
    setTimeRemaining(minutes * 60);
    setIsRunning(true);
    setShowBreak(false);
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeRemaining(0);
    setSelectedTime(null);
    setShowBreak(false);
  };

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, { id: Date.now().toString(), name: newTask, completed: false }]);
      setNewTask("");
      setIsAddingTask(false);
    }
  };

  const removeTask = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const completeSession = () => {
    setShowCelebration(true);
    setTimeout(() => {
      setShowCelebration(false);
      navigate("/garden");
    }, 2000);
  };

  // Break Screen
  if (showBreak) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-pink rounded-3xl p-8 max-w-sm w-full text-center shadow-card animate-scale-in">
          <h2 className="font-display text-2xl font-bold text-pink-foreground mb-4">
            TIME FOR A BREAK!
          </h2>
          <p className="text-pink-foreground/80 mb-6 text-sm">
            Now close your eyes and rest to gain more energy!
          </p>
          <img 
            src={meditation} 
            alt="Meditation" 
            className="w-48 h-48 mx-auto mb-6 animate-float"
          />
          <Button variant="study" onClick={completeSession}>
            Very Well Done!
          </Button>
        </div>
      </div>
    );
  }

  // Celebration Screen
  if (showCelebration) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-highlight/20">
        <div className="bg-highlight rounded-3xl p-8 max-w-sm w-full text-center shadow-card animate-scale-in">
          <h2 className="font-display text-2xl font-bold text-highlight-foreground mb-4">
            GARDEN
          </h2>
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="bg-card rounded-xl p-3 animate-bloom" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="w-12 h-12 mx-auto bg-primary/10 rounded-lg flex items-center justify-center">
                  🌸
                </div>
              </div>
            ))}
          </div>
          <p className="font-bold text-highlight-foreground">VERY WELL DONE!</p>
        </div>
      </div>
    );
  }

  // Timer View
  if (selectedTime !== null) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-card rounded-3xl p-8 max-w-sm w-full text-center shadow-card animate-scale-in">
          <p className="text-muted-foreground text-sm mb-2">TIME:</p>
          <div className="bg-background rounded-2xl py-6 px-8 mb-6 shadow-soft">
            <p className="font-display text-5xl font-bold text-foreground">
              {formatTime(timeRemaining)}
            </p>
            <p className="text-muted-foreground text-sm">MIN.</p>
          </div>
          
          <img 
            src={meditation} 
            alt="Focus" 
            className="w-48 h-48 mx-auto mb-6 animate-pulse-soft"
          />
          
          <div className="flex justify-center gap-4">
            <Button variant="timer" size="icon" onClick={toggleTimer}>
              {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </Button>
            <Button variant="timer" size="icon" onClick={resetTimer}>
              <RotateCcw className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Task Selection & Timer Options
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
        {/* Tasks Card */}
        <div className="bg-card rounded-3xl p-6 shadow-card animate-fade-in">
          <h2 className="font-display text-xl font-bold text-foreground mb-4">Your Tasks</h2>
          <div className="space-y-3 mb-4">
            {tasks.map((task) => (
              <div 
                key={task.id}
                className="flex items-center gap-3 bg-background rounded-xl p-3 shadow-soft"
              >
                <Checkbox 
                  checked={task.completed}
                  onCheckedChange={(checked) => {
                    const wasCompleted = task.completed;
                    setTasks(tasks.map(t => t.id === task.id ? {...t, completed: checked as boolean} : t));
                    // Award flower when task is completed (not uncompleted)
                    if (checked && !wasCompleted) {
                      const earnedFlowers = JSON.parse(localStorage.getItem("earnedFlowers") || "[]");
                      earnedFlowers.push({ id: Date.now(), type: Math.floor(Math.random() * 9), reason: "task" });
                      localStorage.setItem("earnedFlowers", JSON.stringify(earnedFlowers));
                    }
                  }}
                  className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
                <input 
                  type="text"
                  value={task.name}
                  onChange={(e) => setTasks(tasks.map(t => t.id === task.id ? {...t, name: e.target.value} : t))}
                  className={`flex-1 bg-transparent outline-none font-medium ${task.completed ? 'line-through text-muted-foreground' : ''}`}
                />
                <button 
                  onClick={() => removeTask(task.id)}
                  className="text-muted-foreground hover:text-destructive transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          
          {isAddingTask ? (
            <div className="flex gap-2">
              <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && addTask()}
                placeholder="New task..."
                className="flex-1 bg-background rounded-xl p-3 outline-none focus:ring-2 ring-primary"
                autoFocus
              />
              <Button size="icon" onClick={addTask}>
                <Check className="w-4 h-4" />
              </Button>
            </div>
          ) : (
            <button
              onClick={() => setIsAddingTask(true)}
              className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span className="font-medium">Add Task</span>
            </button>
          )}
        </div>

        {/* Timer Options */}
        <div className="bg-coral rounded-3xl p-6 shadow-card animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <h2 className="font-display text-xl font-bold text-coral-foreground mb-4">Choose Focus Time</h2>
          <div className="space-y-3 mb-6">
            {TIMER_OPTIONS.map((option) => (
              <button
                key={option.minutes}
                onClick={() => startTimer(option.minutes)}
                className="w-full flex items-center justify-between bg-card/80 hover:bg-card rounded-xl p-4 transition-all hover:scale-[1.02] shadow-soft"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    📝
                  </div>
                  <span className="font-medium">Focus</span>
                </div>
                <span className="text-primary font-bold">{option.label}</span>
              </button>
            ))}
          </div>
          
          <div className="bg-card rounded-2xl py-4 px-6 shadow-soft text-center">
            <p className="font-display text-lg font-medium text-foreground">
              "Every flower blooms with focus"
            </p>
            <p className="text-muted-foreground text-xs mt-1">Pick a timer to start growing</p>
          </div>
        </div>
      </div>

      {/* Decorative Image */}
      <div className="flex justify-center mt-8">
        <img 
          src={booksFlowers} 
          alt="Books with flowers" 
          className="w-32 h-32 object-contain animate-float opacity-50"
        />
      </div>
    </div>
  );
};

export default Study;
