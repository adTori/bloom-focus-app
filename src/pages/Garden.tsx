import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Flower2 } from "lucide-react";
import bookBouquet from "@/assets/book-bouquet.png";

interface Flower {
  id: number;
  type: number;
}

const FLOWER_EMOJIS = ["🌸", "🌺", "🌻", "🌷", "🌹", "💐", "🌼", "🪻", "🌿"];

const Garden = () => {
  const [flowers, setFlowers] = useState<Flower[]>([]);

  useEffect(() => {
    const savedFlowers = JSON.parse(localStorage.getItem("earnedFlowers") || "[]");
    setFlowers(savedFlowers);
  }, []);

  const totalStudyMinutes = parseInt(localStorage.getItem("totalStudyMinutes") || "0");

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-2">
            My Garden
          </h1>
          <p className="text-muted-foreground">
            {flowers.length === 0 
              ? "Start studying to grow your garden!"
              : `You've earned ${flowers.length} flower${flowers.length !== 1 ? 's' : ''}!`
            }
          </p>
        </div>

        {/* Garden Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card rounded-2xl p-4 text-center shadow-card animate-fade-in">
            <p className="text-2xl font-bold text-primary">{flowers.length}</p>
            <p className="text-sm text-muted-foreground">Flowers</p>
          </div>
          <div className="bg-card rounded-2xl p-4 text-center shadow-card animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <p className="text-2xl font-bold text-primary">{totalStudyMinutes}</p>
            <p className="text-sm text-muted-foreground">Minutes</p>
          </div>
          <div className="bg-card rounded-2xl p-4 text-center shadow-card animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <p className="text-2xl font-bold text-primary">{Math.floor(totalStudyMinutes / 60)}</p>
            <p className="text-sm text-muted-foreground">Hours</p>
          </div>
          <div className="bg-card rounded-2xl p-4 text-center shadow-card animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <p className="text-2xl font-bold text-primary">{Math.floor(flowers.length / 3)}</p>
            <p className="text-sm text-muted-foreground">Bouquets</p>
          </div>
        </div>

        {/* Garden Grid */}
        <div className="bg-highlight rounded-3xl p-6 md:p-8 shadow-card animate-scale-in">
          <div className="flex items-center gap-2 mb-6">
            <Flower2 className="w-6 h-6 text-highlight-foreground" />
            <h2 className="font-display text-xl font-bold text-highlight-foreground">Garden</h2>
          </div>
          
          {flowers.length === 0 ? (
            <div className="text-center py-12">
              <img 
                src={bookBouquet} 
                alt="Empty garden" 
                className="w-32 h-32 mx-auto mb-4 opacity-50"
              />
              <p className="text-highlight-foreground/70">
                Complete study sessions to grow flowers here!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 md:gap-4">
              {flowers.map((flower, index) => (
                <div 
                  key={flower.id}
                  className="bg-card rounded-xl p-3 md:p-4 flex items-center justify-center shadow-soft animate-bloom hover:scale-110 transition-transform cursor-pointer"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <span className="text-2xl md:text-3xl">
                    {FLOWER_EMOJIS[flower.type % FLOWER_EMOJIS.length]}
                  </span>
                </div>
              ))}
              
              {/* Empty slots for visual interest */}
              {flowers.length < 12 && [...Array(Math.min(12 - flowers.length, 6))].map((_, i) => (
                <div 
                  key={`empty-${i}`}
                  className="bg-card/50 rounded-xl p-3 md:p-4 flex items-center justify-center border-2 border-dashed border-highlight-foreground/20"
                >
                  <span className="text-2xl opacity-20">🌱</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Motivation */}
        <div className="mt-8 text-center animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <p className="text-muted-foreground italic">
            "Every flower you grow represents your dedication to learning."
          </p>
        </div>
      </div>
    </div>
  );
};

export default Garden;
