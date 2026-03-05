import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const QA = () => {
  const faqs = [
    {
      question: "How do I earn flowers?",
      answer: "You earn flowers by completing tasks on the Study page. Each task you check off adds a beautiful flower to your garden! You also earn a flower when you complete a focus timer session.",
    },
    {
      question: "What are the study timers for?",
      answer: "The study timers help you focus using the Pomodoro technique. Choose a focus time (5, 15, 30, or 45 minutes), and when the timer completes, you'll hear a notification sound and be taken to a rest screen. The timers work even when your screen is off!",
    },
    {
      question: "What happens before I start a timer?",
      answer: "Before starting a focus session, you'll see a hydration check screen reminding you to fill up a water bottle. During the session, you'll also receive positive affirmations and hydration reminders to keep you going.",
    },
    {
      question: "How does my garden grow?",
      answer: "Your garden grows as you complete tasks and focus sessions. The more you focus and accomplish, the more flowers bloom in your garden. It's a visual representation of your productivity!",
    },
    {
      question: "What are bouquets?",
      answer: "Bouquets are milestone rewards! For every 3 flowers you collect, you earn 1 bouquet. It's a fun way to track your bigger achievements - keep studying to grow your bouquet collection!",
    },
    {
      question: "Can I lose my flowers?",
      answer: "No! Once you earn a flower, it's yours forever. Your garden only grows - it never shrinks. This encourages consistent progress without fear of losing your achievements.",
    },
    {
      question: "What happens after a focus session?",
      answer: "After completing a focus session, you'll hear a notification sound and see a 'Time to Rest' screen with calm instrumental music. It shows your daily progress, ideas to gain more energy, and gives you the option to start a new study session or view your garden progress.",
    },
    {
      question: "Does the timer work in the background?",
      answer: "Yes! The timer uses background technology so it keeps running even if you switch tabs or your screen turns off. You'll hear a notification sound when it completes.",
    },
    {
      question: "Is my progress saved?",
      answer: "Yes! Your flowers, tasks, and study minutes are saved locally in your browser. As long as you use the same browser, your garden will be waiting for you.",
    },
    {
      question: "How do I reset my progress?",
      answer: "You can reset all your progress using the 'Reset All Progress' button at the bottom of this page. This will clear your flowers, tasks, study minutes, and start fresh. This action cannot be undone!",
    },
  ];

  const [isResetComplete, setIsResetComplete] = useState(false);

  const handleResetAll = () => {
    localStorage.removeItem("earnedFlowers");
    localStorage.removeItem("studyTasks");
    localStorage.removeItem("totalStudyMinutes");
    localStorage.removeItem("dailyStudyMinutes");
    localStorage.removeItem("dailyFlowersEarned");
    setIsResetComplete(true);
    setTimeout(() => setIsResetComplete(false), 3000);
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="font-display text-3xl font-bold text-primary mb-2">
            Questions & Answers
          </h1>
          <p className="text-muted-foreground">
            Everything you need to know about Study Flow.er
          </p>
        </div>

        <div className="bg-card rounded-3xl p-6 shadow-card animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-none">
                <AccordionTrigger className="text-left font-medium hover:text-primary hover:no-underline py-4 px-4 rounded-xl hover:bg-background transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4 text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Reset Section */}
        <div className="bg-card rounded-3xl p-6 shadow-card animate-fade-in mt-6" style={{ animationDelay: "0.2s" }}>
          <h2 className="font-display text-xl font-bold text-foreground mb-2">Reset Progress</h2>
          <p className="text-muted-foreground text-sm mb-4">
            Want to start fresh? This will clear all your flowers, tasks, and study minutes. This action cannot be undone.
          </p>
          
          {isResetComplete ? (
            <div className="bg-green-100 text-green-800 rounded-xl p-4 text-center animate-fade-in">
              ✅ All progress has been reset! Refresh the page to see changes.
            </div>
          ) : (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="w-full">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset All Progress
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete all your flowers, tasks, and study minutes. Your garden will be empty and you'll start from scratch.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleResetAll}>
                    Yes, Reset Everything
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        </div>
      </div>
    </div>
  );
};

export default QA;
