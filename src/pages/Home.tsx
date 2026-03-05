import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import booksFlowers from "@/assets/books-flowers.png";
import bookBouquet from "@/assets/book-bouquet.png";
import wateringCan from "@/assets/watering-can.png";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 container mx-auto px-4 py-12 flex flex-col items-center justify-center">
        <h1 className="font-display text-3xl md:text-5xl font-bold text-primary text-center mb-12 md:mb-16 animate-fade-in">
          BUILD YOUR GARDEN AND STAY FOCUSED
        </h1>
        
        {/* Illustrations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 max-w-4xl mx-auto mb-12">
          <div className="flex justify-center animate-float" style={{ animationDelay: "0s" }}>
            <div className="bg-card rounded-2xl p-4 shadow-card">
              <img 
                src={booksFlowers} 
                alt="Books with flowers" 
                className="w-48 h-48 md:w-56 md:h-56 object-contain"
              />
            </div>
          </div>
          
          {/* Small pictures - row on mobile, column on desktop */}
          <div className="flex flex-row md:flex-col items-center justify-center gap-4 animate-float" style={{ animationDelay: "0.5s" }}>
            <div className="bg-card rounded-2xl p-4 shadow-card">
              <img 
                src={wateringCan} 
                alt="Watering can" 
                className="w-20 h-20 object-contain"
              />
            </div>
            <div className="bg-card rounded-2xl p-4 shadow-card">
              <img 
                src={booksFlowers} 
                alt="Study materials" 
                className="w-20 h-20 object-contain"
              />
            </div>
          </div>
          
          <div className="flex justify-center animate-float" style={{ animationDelay: "1s" }}>
            <div className="bg-card rounded-2xl p-4 shadow-card">
              <img 
                src={bookBouquet} 
                alt="Book with flower bouquet" 
                className="w-48 h-48 md:w-56 md:h-56 object-contain"
              />
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <Link to="/study">
            <Button variant="study" size="lg" className="w-full min-w-[200px]">
              Study
            </Button>
          </Link>
          <Link to="/garden">
            <Button variant="garden" size="lg" className="w-full min-w-[200px]">
              My Garden
            </Button>
          </Link>
        </div>
      </section>

      {/* Decorative bottom */}
      <div className="h-2 bg-highlight/50" />
    </div>
  );
};

export default Home;
