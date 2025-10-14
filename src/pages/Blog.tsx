import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const blogPosts = [
  // Bankruptcy Topics
  {
    category: "Bankruptcy",
    title: "Will Bankruptcy Erase All My Debts?",
    excerpt: "Understanding which debts can and cannot be discharged in Chapter 7 and Chapter 13 bankruptcy.",
    date: "March 15, 2024",
    slug: "/blog/will-bankruptcy-erase-all-debts",
    readTime: "5 min read"
  },
  {
    category: "Bankruptcy",
    title: "Chapter 7 vs Chapter 13: Which Is Right for You?",
    excerpt: "Compare the two most common bankruptcy types and learn which option best fits your financial situation.",
    date: "March 10, 2024",
    slug: "/blog/chapter-7-vs-chapter-13",
    readTime: "7 min read"
  },
  {
    category: "Bankruptcy",
    title: "How Bankruptcy Affects Your Home, Car, and Assets",
    excerpt: "Learn about Tennessee bankruptcy exemptions and what property you can keep when filing.",
    date: "March 5, 2024",
    slug: "/blog/bankruptcy-affects-assets",
    readTime: "6 min read"
  },
  {
    category: "Bankruptcy",
    title: "Does Bankruptcy Stop Foreclosure in Tennessee?",
    excerpt: "How the automatic stay and Chapter 13 can save your home from foreclosure.",
    date: "February 28, 2024",
    slug: "/blog/bankruptcy-stop-foreclosure-tennessee",
    readTime: "5 min read"
  },
  // SSDI Topics
  {
    category: "Disability",
    title: "What to Do If SSDI Is Denied",
    excerpt: "Step-by-step guide to appealing a Social Security Disability denial and winning benefits.",
    date: "March 12, 2024",
    slug: "/blog/what-to-do-ssdi-denied",
    readTime: "8 min read"
  },
  {
    category: "Disability",
    title: "SSDI Application Timeline in Tennessee",
    excerpt: "How long does the disability process take? Realistic timelines for each stage of SSDI claims.",
    date: "March 8, 2024",
    slug: "/blog/ssdi-timeline-tennessee",
    readTime: "6 min read"
  },
  {
    category: "Disability",
    title: "Common Mistakes in SSDI Appeals",
    excerpt: "Avoid these critical errors that lead to denied disability appeals and lost benefits.",
    date: "March 3, 2024",
    slug: "/blog/common-ssdi-appeal-mistakes",
    readTime: "7 min read"
  },
  {
    category: "Disability",
    title: "Difference Between SSDI and SSI",
    excerpt: "Understanding the key differences between Social Security Disability Insurance and Supplemental Security Income.",
    date: "February 25, 2024",
    slug: "/blog/ssdi-vs-ssi-difference",
    readTime: "5 min read"
  },
  // Personal Injury Topics
  {
    category: "Personal Injury",
    title: "What to Do Immediately After a Car Accident in Tennessee",
    excerpt: "Critical steps to take at the accident scene to protect your health and legal rights.",
    date: "March 14, 2024",
    slug: "/blog/after-car-accident-tennessee",
    readTime: "6 min read"
  },
  {
    category: "Personal Injury",
    title: "Slip & Fall Claims: What You Must Prove",
    excerpt: "The legal elements required to win a premises liability case in Tennessee.",
    date: "March 7, 2024",
    slug: "/blog/slip-fall-what-to-prove",
    readTime: "7 min read"
  },
  {
    category: "Personal Injury",
    title: "How Long Do You Have to File a Personal Injury Claim in Tennessee?",
    excerpt: "Understanding Tennessee's statute of limitations for injury lawsuits.",
    date: "March 1, 2024",
    slug: "/blog/tennessee-injury-statute-limitations",
    readTime: "5 min read"
  },
  {
    category: "Personal Injury",
    title: "How Much Is My Injury Case Worth?",
    excerpt: "Factors that determine personal injury settlement and verdict values in Tennessee.",
    date: "February 22, 2024",
    slug: "/blog/injury-case-value-calculator",
    readTime: "8 min read"
  },
];

const categories = ["All", "Bankruptcy", "Disability", "Personal Injury"];

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = selectedCategory === "All" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Legal Resources & Blog
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Expert insights on bankruptcy, disability, and personal injury law
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "hero" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post, idx) => (
                  <Link key={idx} to={post.slug}>
                    <Card className="p-6 hover-lift h-full cursor-pointer">
                      <div className="mb-4">
                        <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-accent/10 text-accent">
                          {post.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-display font-bold mb-3">{post.title}</h3>
                      <p className="text-muted-foreground mb-4 line-clamp-3">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span>{post.date}</span>
                        </div>
                        <span>{post.readTime}</span>
                      </div>
                      <div className="mt-4 flex items-center text-accent font-semibold">
                        Read More <ArrowRight className="h-4 w-4 ml-2" />
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">Need Legal Help?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Reading is helpful, but personalized legal advice is better. Schedule a free consultation today.
              </p>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Get Your Free Consultation
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
