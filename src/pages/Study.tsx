import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Plus, X, Play, Pause, RotateCcw, Check, Droplet, Volume2, VolumeX } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import meditation from "@/assets/meditation.png";
import booksFlowers from "@/assets/books-flowers.png";
import { useNavigate, Link } from "react-router-dom";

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

const POSITIVE_AFFIRMATIONS = [
  "You're doing amazing! 🌟",
  "Keep up the great work! 💪",
  "Your focus is growing stronger! 🌱",
  "You've got this! ✨",
  "Every moment counts! 🎯",
  "Your dedication is inspiring! 🌸",
  "Stay in the flow! 🌊",
  "Great things take time! ⏰",
  "You're making progress! 📈",
  "Believe in yourself! 💫",
];

const BREAK_ADVICES = [
  "🌬️ Take a few deep breaths",
  "🧘 Stretch your body gently",
  "🌿 Get some fresh air",
  "👀 Rest your eyes - look at something far away",
  "💧 Drink some water",
  "🚶 Take a short walk",
  "🎵 Listen to a calming song",
  "☀️ Step outside for a moment",
  "🌸 Appreciate something beautiful around you",
  "🤸 Do a quick stretch routine",
];

const Study = () => {
  const navigate = useNavigate();
  
  // Load tasks from localStorage on mount
  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem("studyTasks");
    if (savedTasks) {
      return JSON.parse(savedTasks);
    }
    return [
      { id: "1", name: "Explore this app", completed: false },
      { id: "2", name: "Learn something to grow your garden", completed: false },
    ];
  });
  
  const [newTask, setNewTask] = useState("");
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [selectedTime, setSelectedTime] = useState<number | null>(null);
  const [timeRemaining, setTimeRemaining] = useState<number>(0);
  const [isRunning, setIsRunning] = useState(false);
  const [showBreak, setShowBreak] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showWaterPrep, setShowWaterPrep] = useState(false);
  const [currentReminder, setCurrentReminder] = useState<string>("");
  const [pendingTimerMinutes, setPendingTimerMinutes] = useState<number | null>(null);
  
  // Use ref to track the actual timer duration for when it completes
  const timerDurationRef = useRef<number>(0);
  const lastWaterReminderRef = useRef<number>(0);
  const reminderIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const workerRef = useRef<Worker | null>(null);
  const breakAudioRef = useRef<HTMLAudioElement | null>(null);
  const [notifVolume, setNotifVolume] = useState(() => {
    const saved = localStorage.getItem("notifVolume");
    return saved ? parseFloat(saved) : 0.4;
  });
  const [notifMuted, setNotifMuted] = useState(() => {
    return localStorage.getItem("notifMuted") === "true";
  });

  // Initialize Web Worker for background timer
  useEffect(() => {
    workerRef.current = new Worker('/timer-worker.js');
    
    workerRef.current.onmessage = (e) => {
      const { type, time } = e.data;
      if (type === 'tick') {
        setTimeRemaining(time);
      } else if (type === 'complete') {
        setIsRunning(false);
        setShowBreak(true);
          // Play notification sound using saved volume
          try {
            const savedMuted = localStorage.getItem("notifMuted") === "true";
            if (!savedMuted) {
              const savedVol = parseFloat(localStorage.getItem("notifVolume") || "0.4");
              const notifAudio = new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3');
              notifAudio.volume = savedVol;
              notifAudio.play().catch(() => {});
            }
          } catch {}
        // Save the completed timer minutes using the ref value
        const completedMinutes = timerDurationRef.current;
        const totalMinutes = parseInt(localStorage.getItem("totalStudyMinutes") || "0");
        const dailyMinutes = parseInt(localStorage.getItem("dailyStudyMinutes") || "0");
        localStorage.setItem("totalStudyMinutes", String(totalMinutes + completedMinutes));
        localStorage.setItem("dailyStudyMinutes", String(dailyMinutes + completedMinutes));
        // Update daily flowers count
        const dailyFlowers = parseInt(localStorage.getItem("dailyFlowersEarned") || "0");
        localStorage.setItem("dailyFlowersEarned", String(dailyFlowers + 1));
        // Award a flower for completing the timer
        const earnedFlowers = JSON.parse(localStorage.getItem("earnedFlowers") || "[]");
        earnedFlowers.push({ id: Date.now(), type: Math.floor(Math.random() * 9), reason: "timer" });
        localStorage.setItem("earnedFlowers", JSON.stringify(earnedFlowers));
      }
    };
    
    return () => {
      workerRef.current?.terminate();
    };
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("studyTasks", JSON.stringify(tasks));
  }, [tasks]);

  // Reminder system - every 20 seconds with affirmation, water only once per minute
  useEffect(() => {
    if (isRunning) {
      // Show immediate affirmation when timer starts
      const randomAffirmation = POSITIVE_AFFIRMATIONS[Math.floor(Math.random() * POSITIVE_AFFIRMATIONS.length)];
      setCurrentReminder(randomAffirmation);
      
      reminderIntervalRef.current = setInterval(() => {
        const now = Date.now();
        const timeSinceLastWater = now - lastWaterReminderRef.current;
        
        // Show water reminder only once per minute (60000ms)
        if (timeSinceLastWater >= 60000) {
          setCurrentReminder("💧 Stay hydrated! Take a sip of water.");
          lastWaterReminderRef.current = now;
        } else {
          // Show random positive affirmation
          const affirmation = POSITIVE_AFFIRMATIONS[Math.floor(Math.random() * POSITIVE_AFFIRMATIONS.length)];
          setCurrentReminder(affirmation);
        }
      }, 20000); // Every 20 seconds
      
      return () => {
        if (reminderIntervalRef.current) {
          clearInterval(reminderIntervalRef.current);
        }
      };
    } else {
      setCurrentReminder("");
      if (reminderIntervalRef.current) {
        clearInterval(reminderIntervalRef.current);
      }
    }
  }, [isRunning]); // Only depend on isRunning, not timeRemaining

  // Sync with worker when running state changes
  useEffect(() => {
    if (isRunning && timeRemaining > 0 && workerRef.current) {
      workerRef.current.postMessage({ action: 'start', time: timeRemaining });
    } else if (!isRunning && workerRef.current) {
      workerRef.current.postMessage({ action: 'pause' });
    }
  }, [isRunning]);

  // Request wake lock to keep timer running
  useEffect(() => {
    let wakeLock: WakeLockSentinel | null = null;
    
    const requestWakeLock = async () => {
      if ('wakeLock' in navigator && isRunning) {
        try {
          wakeLock = await navigator.wakeLock.request('screen');
        } catch (err) {
          console.log('Wake Lock not supported or failed');
        }
      }
    };
    
    if (isRunning) {
      requestWakeLock();
    }
    
    return () => {
      wakeLock?.release();
    };
  }, [isRunning]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}.${secs.toString().padStart(2, "0")}`;
  };

  const handleTimerClick = (minutes: number) => {
    setPendingTimerMinutes(minutes);
    setShowWaterPrep(true);
  };

  const startTimer = (minutes: number) => {
    setSelectedTime(minutes);
    timerDurationRef.current = minutes; // Store the duration in ref
    setTimeRemaining(minutes * 60);
    setIsRunning(true);
    setShowBreak(false);
    lastWaterReminderRef.current = Date.now(); // Reset water reminder timer
  };

  const confirmWaterReady = () => {
    setShowWaterPrep(false);
    if (pendingTimerMinutes !== null) {
      startTimer(pendingTimerMinutes);
      setPendingTimerMinutes(null);
    }
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeRemaining(0);
    setSelectedTime(null);
    setShowBreak(false);
    setCurrentReminder("");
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

  // Water Preparation Screen
  if (showWaterPrep) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-sky-100 rounded-3xl p-8 max-w-sm w-full text-center shadow-card animate-scale-in">
          <Droplet className="w-16 h-16 mx-auto mb-4 text-sky-500" />
          <h2 className="font-display text-2xl font-bold text-sky-800 mb-4">
            HYDRATION CHECK! 💧
          </h2>
          <p className="text-sky-700 mb-6 text-sm">
            Before you start, please fill up a bottle of water and keep it close by. Staying hydrated helps you focus better!
          </p>
          <Button 
            onClick={confirmWaterReady}
            className="bg-sky-500 hover:bg-sky-600 text-white"
          >
            I'm Ready to Focus!
          </Button>
        </div>
      </div>
    );
  }

  // Break Screen
  if (showBreak) {
    const dailyMinutes = parseInt(localStorage.getItem("dailyStudyMinutes") || "0");
    const dailyFlowers = parseInt(localStorage.getItem("dailyFlowersEarned") || "0");
    // Get 3 unique random advices
    const shuffled = [...BREAK_ADVICES].sort(() => Math.random() - 0.5);
    const threeAdvices = shuffled.slice(0, 3);
    
    // Play calm instrumental audio
    if (!breakAudioRef.current) {
      breakAudioRef.current = new Audio('https://assets.mixkit.co/music/preview/mixkit-serene-view-443.mp3');
      breakAudioRef.current.loop = true;
      breakAudioRef.current.volume = 0.3;
      breakAudioRef.current.play().catch(() => {});
    }
    
    const handleNewSession = () => {
      breakAudioRef.current?.pause();
      breakAudioRef.current = null;
      resetTimer();
    };
    
    const handleShowProgress = () => {
      breakAudioRef.current?.pause();
      breakAudioRef.current = null;
      navigate("/garden");
    };
    
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-pink rounded-3xl p-8 max-w-sm w-full text-center shadow-card animate-scale-in">
          <h2 className="font-display text-2xl font-bold text-pink-foreground mb-4">
            TIME TO REST
          </h2>
          <p className="text-pink-foreground/80 mb-4 text-sm">
            Today you've studied for {dailyMinutes} minutes
            <br />
            and earned {dailyFlowers} flower{dailyFlowers !== 1 ? 's' : ''}
          </p>
          <div className="bg-[#FFFAFA] rounded-xl p-4 mb-4">
            <p className="text-pink-foreground font-medium text-sm mb-2">Ideas to gain more energy:</p>
            <ul className="text-pink-foreground/90 text-sm text-left space-y-1">
              {threeAdvices.map((advice, index) => (
                <li key={index}>• {advice}</li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-2xl p-4 mb-6 mt-6">
            <img 
              src={meditation} 
              alt="Meditation" 
              className="w-48 h-48 mx-auto animate-float"
            />
          </div>
          {/* Volume Control */}
          <div className="flex items-center gap-3 mb-6 px-2">
            <button
              onClick={() => {
                if (breakAudioRef.current) {
                  breakAudioRef.current.muted = !breakAudioRef.current.muted;
                }
              }}
              className="text-pink-foreground/70 hover:text-pink-foreground transition-colors flex-shrink-0"
            >
              {breakAudioRef.current?.muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <Slider
              defaultValue={[30]}
              max={100}
              step={1}
              onValueChange={(value) => {
                if (breakAudioRef.current) {
                  breakAudioRef.current.volume = value[0] / 100;
                  if (value[0] === 0) breakAudioRef.current.muted = true;
                  else breakAudioRef.current.muted = false;
                }
              }}
              className="flex-1"
            />
          </div>
          <div className="flex flex-col gap-3">
            <Button variant="study" onClick={handleNewSession} className="w-full">
              New Study Session
            </Button>
            <Button variant="garden" onClick={handleShowProgress} className="w-full">
              Show My Progress
            </Button>
          </div>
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
          <div className="bg-background rounded-2xl py-6 px-8 mb-4 shadow-soft">
            <p className="font-display text-5xl font-bold text-foreground">
              {formatTime(timeRemaining)}
            </p>
            <p className="text-muted-foreground text-sm">MIN.</p>
          </div>
          
          {/* Reminder Display */}
          {currentReminder && (
            <div className="bg-primary/10 rounded-xl py-3 px-4 mb-4 animate-fade-in">
              <p className="text-primary font-medium text-sm">{currentReminder}</p>
            </div>
          )}
          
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
          <h2 className="font-display text-xl font-bold text-foreground mb-4">My To Do List</h2>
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
                onClick={() => handleTimerClick(option.minutes)}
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

        {/* Notification Sound Volume */}
        <div className="max-w-4xl mx-auto mt-6 bg-card rounded-3xl p-5 shadow-card animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <p className="text-sm font-medium text-foreground mb-1">🔔 Timer Finish Sound</p>
          <p className="text-xs text-muted-foreground mb-3">Adjust the volume of the chime that plays when your focus timer ends.</p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                const newMuted = !notifMuted;
                setNotifMuted(newMuted);
                localStorage.setItem("notifMuted", String(newMuted));
              }}
              className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
            >
              {notifMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <Slider
              defaultValue={[notifVolume * 100]}
              max={100}
              step={1}
              onValueChange={(value) => {
                const vol = value[0] / 100;
                setNotifVolume(vol);
                localStorage.setItem("notifVolume", String(vol));
                if (value[0] === 0) {
                  setNotifMuted(true);
                  localStorage.setItem("notifMuted", "true");
                } else if (notifMuted) {
                  setNotifMuted(false);
                  localStorage.setItem("notifMuted", "false");
                }
              }}
              className="flex-1"
            />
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
