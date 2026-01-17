import flowerIcons from "@/assets/flower-icons.png";

const About = () => {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="font-display text-3xl font-bold text-primary mb-2">
            About Us
          </h1>
          <p className="text-muted-foreground">
            The story behind Study Flow.er
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-card rounded-3xl p-6 shadow-card animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <h2 className="font-display text-xl font-bold text-foreground mb-4">
              Our Mission 🌸
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Study Flow.er was created with a simple belief: productivity should feel rewarding, 
              not punishing. We wanted to build a study companion that celebrates your achievements 
              and turns focused work into something beautiful.
            </p>
          </div>

          <div className="bg-coral rounded-3xl p-6 shadow-card animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h2 className="font-display text-xl font-bold text-coral-foreground mb-4">
              How It Works 🌱
            </h2>
            <p className="text-coral-foreground/80 leading-relaxed">
              Every task you complete and every minute you focus plants a seed in your digital garden. 
              Watch your garden bloom as you build better study habits. The more consistent you are, 
              the more beautiful your garden becomes!
            </p>
          </div>

          <div className="bg-pink rounded-3xl p-6 shadow-card animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <h2 className="font-display text-xl font-bold text-pink-foreground mb-4">
              Why Flowers? 🌷
            </h2>
            <p className="text-pink-foreground/80 leading-relaxed">
              Flowers represent growth, patience, and the beauty of consistent care. 
              Just like a garden, your knowledge and skills bloom when you nurture them 
              with regular attention and effort.
            </p>
          </div>

          <div className="bg-highlight rounded-3xl p-6 shadow-card animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <h2 className="font-display text-xl font-bold text-highlight-foreground mb-4">
              Our Promise 💐
            </h2>
            <p className="text-highlight-foreground/80 leading-relaxed">
              We're committed to keeping Study Flow.er simple, delightful, and focused on 
              what matters most: helping you achieve your goals while enjoying the journey. 
              Your garden is a testament to your dedication!
            </p>
          </div>
        </div>

        <div className="flex justify-center mt-8">
          <img 
            src={flowerIcons} 
            alt="Beautiful flowers" 
            className="w-32 h-32 object-contain animate-float opacity-70"
          />
        </div>
      </div>
    </div>
  );
};

export default About;