import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { toast } from "sonner";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Study from "./pages/Study";
import Garden from "./pages/Garden";
import QA from "./pages/QA";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const AppContent = () => {
  useEffect(() => {
    const today = new Date().toDateString();
    const lastVisit = localStorage.getItem("lastVisitDate");
    
    if (lastVisit !== today) {
      // First visit today - give a welcome flower!
      const earnedFlowers = JSON.parse(localStorage.getItem("earnedFlowers") || "[]");
      earnedFlowers.push({ id: Date.now(), type: Math.floor(Math.random() * 9), reason: "daily" });
      localStorage.setItem("earnedFlowers", JSON.stringify(earnedFlowers));
      localStorage.setItem("lastVisitDate", today);
      
      toast("🌸 Welcome back!", {
        description: "You earned a flower just for showing up today!",
      });
    }
  }, []);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/study" element={<Study />} />
        <Route path="/garden" element={<Garden />} />
        <Route path="/qa" element={<QA />} />
        <Route path="/about" element={<About />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
