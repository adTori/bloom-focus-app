import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const QA = () => {
  const faqs = [
    {
      question: "How do I earn flowers?",
      answer: "You earn flowers by completing tasks on the Study page. Each task you check off adds a beautiful flower to your garden! You also get a bonus flower just for opening the app each day.",
    },
    {
      question: "What are the study timers for?",
      answer: "The study timers help you focus using the Pomodoro technique. Choose a focus time (5, 15, 30, or 45 minutes), and when the timer completes, you'll be reminded to take a break. The minutes you study are tracked in your garden!",
    },
    {
      question: "What are bouquets?",
      answer: "Bouquets are milestone rewards! For every 3 flowers you collect, you earn 1 bouquet. It's a fun way to track your bigger achievements - keep studying to grow your bouquet collection!",
    },
    {
      question: "How does my garden grow?",
      answer: "Your garden grows as you complete tasks and study sessions. The more you focus and accomplish, the more flowers bloom in your garden. It's a visual representation of your productivity!",
    },
    {
      question: "Can I lose my flowers?",
      answer: "No! Once you earn a flower, it's yours forever. Your garden only grows - it never shrinks. This encourages consistent progress without fear of losing your achievements.",
    },
    {
      question: "What happens after a focus session?",
      answer: "After completing a focus session, you'll see a break screen encouraging you to rest your eyes and recharge. Taking breaks is important for sustained productivity!",
    },
    {
      question: "Is my progress saved?",
      answer: "Yes! Your flowers, tasks, and study minutes are saved locally in your browser. As long as you use the same browser, your garden will be waiting for you.",
    },
  ];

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
      </div>
    </div>
  );
};

export default QA;