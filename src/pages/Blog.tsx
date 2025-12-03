import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const blogPosts = [
  {
    category: "Criminal Defense",
    title: "Tennessee DUI",
    excerpt: "DUI Charges in Tennessee & Obtaining Your Restricted Driver's License. Understanding the penalties, costs, and how to navigate the legal process.",
    date: "April 22, 2023",
    slug: "/blog/tennessee-dui",
    readTime: "3 min read"
  },
];

const Blog = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24">
        <section className="py-24" style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center fade-in">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
                Legal Resources & Blog
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Expert insights delivered to you in easier terms monthly
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-lg text-muted-foreground leading-relaxed">
                At Spurrell, Studer, & Ganger, PLLC, we are dedicated to providing our clients with the best possible legal counsel. We understand that the legal system can be intimidating and complicated, so we strive to make sense of it all for our clients. Our law firm is proud to provide our monthly blog posts to help make the law easier to understand. Through these posts, we will break down complex laws and regulations into simple, easy-to-understand language. We invite you to explore our blog and stay updated on the latest legal news.
              </p>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container px-4 mx-auto">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogPosts.map((post, idx) => (
                  <Link key={idx} to={post.slug}>
                    <Card className="p-6 hover-lift h-full cursor-pointer">
                      <div className="mb-4">
                        <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full" style={{ backgroundColor: 'rgba(212, 197, 185, 0.2)', color: '#2d8a9e' }}>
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
                      <div className="mt-4 flex items-center font-semibold" style={{ color: '#2d8a9e' }}>
                        Read More <ArrowRight className="h-4 w-4 ml-2" />
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-24" style={{ background: '#f5f5f5' }}>
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-display font-bold mb-6">Need Legal Help?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Reading is helpful, but personalized legal advice is better. Schedule a consultation today.
              </p>
              <Link to="/contact">
                <Button size="lg" variant="hero">
                  Get Your Consultation
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <footer className="py-4 text-center" style={{ background: '#1a5f7a', color: 'white' }}>
        <p className="mb-0">&copy; {new Date().getFullYear()} Spurrell, Studer & Ganger, PLLC. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default Blog;
