import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Jennifer Thompson",
    case: "Personal Injury",
    rating: 5,
    text: "After my accident, I felt lost. The team fought tirelessly for me, answered every question promptly, and secured a settlement that changed my life. Their professionalism and care were exceptional.",
  },
  {
    name: "David Martinez",
    case: "Criminal Defense",
    rating: 5,
    text: "Facing criminal charges was terrifying. Robert Harrison responded within hours, explained my options honestly, and kept me updated at every turn. All charges were dropped. I can't thank him enough.",
  },
  {
    name: "Susan & James Parker",
    case: "Family Law",
    rating: 5,
    text: "Sarah Mitchell guided us through a difficult divorce with compassion and wisdom. She protected our children's interests while ensuring a fair outcome.",
  },
];

export const Testimonials = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Client Success Stories</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real results from real clients who trusted us with their cases
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="p-8 hover-lift border-border/50 bg-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground/90 leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>
              <div className="border-t border-border pt-4">
                <p className="font-semibold">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.case}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
