import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { useQuery } from "@tanstack/react-query";
import { BlogPost } from "@shared/schema";
import { format } from "date-fns";
import { ArrowRight, Calendar, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Updates() {
  const { data: posts, isLoading, error } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog-posts"],
  });

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, this would submit to a newsletter service
    alert("Thank you for subscribing! You'll receive updates on our progress.");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="pt-24 pb-20 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="pt-24 pb-20 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Unable to Load Updates</h2>
            <p className="text-gray-600">Please try again later.</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="pt-24 pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Progress Updates</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Stay informed with regular updates on our construction progress, community development, and the impact of your donations.
            </p>
          </div>

          {/* Blog Posts Grid */}
          {posts && posts.length > 0 ? (
            <div className="grid lg:grid-cols-3 gap-8 mb-16">
              {posts.map((post) => (
                <Card 
                  key={post.id} 
                  className="bg-neutral hover:shadow-xl transition duration-200 cursor-pointer"
                  data-testid={`card-blog-post-${post.id}`}
                >
                  <div className="aspect-w-16 aspect-h-9">
                    <img 
                      src={post.imageUrl} 
                      alt={post.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                      data-testid={`img-blog-post-${post.id}`}
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-center text-sm text-primary font-medium mb-2">
                      <Calendar className="w-4 h-4 mr-1" />
                      <span data-testid={`date-blog-post-${post.id}`}>
                        {format(new Date(post.date), "MMMM d, yyyy")}
                      </span>
                    </div>
                    <CardTitle className="text-xl" data-testid={`title-blog-post-${post.id}`}>
                      {post.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription 
                      className="text-gray-600 mb-4"
                      data-testid={`excerpt-blog-post-${post.id}`}
                    >
                      {post.excerpt}
                    </CardDescription>
                    <Button 
                      variant="ghost" 
                      className="text-primary font-medium hover:text-primary/80 p-0"
                      data-testid={`button-read-more-${post.id}`}
                    >
                      Read more <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center mb-16">
              <p className="text-gray-600">No updates available at this time. Check back soon for construction progress!</p>
            </div>
          )}

          {/* Load More Button */}
          {posts && posts.length > 0 && (
            <div className="text-center mb-16">
              <Button 
                className="bg-primary text-white hover:bg-primary/90"
                data-testid="button-load-more-updates"
              >
                Load More Updates
              </Button>
            </div>
          )}

          {/* Newsletter Signup */}
          <Card className="bg-primary text-white">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Stay Updated</CardTitle>
              <CardDescription className="text-green-100">
                Get the latest progress updates delivered to your inbox
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto">
                <div className="flex gap-4">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    required
                    className="flex-1 bg-white text-gray-800"
                    data-testid="input-newsletter-email"
                  />
                  <Button
                    type="submit"
                    variant="secondary"
                    className="bg-white text-primary hover:bg-gray-100"
                    data-testid="button-newsletter-subscribe"
                  >
                    Subscribe
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Additional Info */}
          <div className="mt-16 grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">What to Expect</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-600">
                  <li>• Weekly construction progress photos</li>
                  <li>• Monthly financial transparency reports</li>
                  <li>• Stories from community partners</li>
                  <li>• Volunteer spotlights and opportunities</li>
                  <li>• Upcoming milestones and events</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Follow Our Journey</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  We believe in complete transparency. Every update shows exactly how your donations are being used to create homes and transform lives.
                </p>
                <div className="flex space-x-4">
                  <a href="#" className="text-primary hover:text-primary/80">
                    <i className="fab fa-facebook text-2xl"></i>
                  </a>
                  <a href="#" className="text-primary hover:text-primary/80">
                    <i className="fab fa-instagram text-2xl"></i>
                  </a>
                  <a href="#" className="text-primary hover:text-primary/80">
                    <i className="fab fa-twitter text-2xl"></i>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
