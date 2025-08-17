import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import Footer from "@/components/footer";
import DonationProgress from "@/components/donation-progress";
import { Link } from "wouter";
import { CheckCircle, Users, Leaf, Home, Droplets, Mountain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      
      {/* Mission Preview Section */}
      <section id="mission" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Our Mission</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We believe everyone deserves a safe place to call home. Our mission is to create a self-sustaining community where individuals experiencing homelessness can rebuild their lives with dignity and hope.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="order-2 md:order-1">
              <img 
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500" 
                alt="Colorado landscape with Rio Grande River" 
                className="rounded-xl shadow-lg w-full"
                data-testid="img-colorado-landscape"
              />
            </div>
            <div className="order-1 md:order-2">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">The Perfect Location</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We've identified nearly 100 acres of beautiful land in Colorado near the Rio Grande River. This peaceful location will provide the perfect setting for our tiny home community. Our first goal is raising $100,000 to purchase this land and begin building homes for those in need.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <CheckCircle className="text-primary text-xl mr-3" />
                  <span className="text-gray-700">Nearly 100 acres of pristine Colorado land</span>
                </div>
                <div className="flex items-center">
                  <Droplets className="text-primary text-xl mr-3" />
                  <span className="text-gray-700">Near Rio Grande River for water access</span>
                </div>
                <div className="flex items-center">
                  <Leaf className="text-primary text-xl mr-3" />
                  <span className="text-gray-700">Peaceful rural setting for healing and growth</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-neutral text-center">
              <CardHeader>
                <Home className="text-primary text-4xl mx-auto mb-4" />
                <CardTitle className="text-xl">Tiny Homes</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600">
                  Each 400-500 sq ft home will include a bedroom, bathroom, kitchenette, and living area, designed for comfort and privacy.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="bg-neutral text-center">
              <CardHeader>
                <Users className="text-primary text-4xl mx-auto mb-4" />
                <CardTitle className="text-xl">Community</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600">
                  A central community building will provide shared spaces, support services, and opportunities for residents to connect and grow.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="bg-neutral text-center">
              <CardHeader>
                <Leaf className="text-primary text-4xl mx-auto mb-4" />
                <CardTitle className="text-xl">Sustainability</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600">
                  Solar power, water wells, and sustainable building materials will make this community environmentally responsible and cost-effective.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
          
          {/* Current Progress */}
          <div className="mb-12">
            <DonationProgress goal={100000} showDetails={false} className="max-w-2xl mx-auto" />
          </div>
          
          <div className="text-center mt-12">
            <Link href="/mission">
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white" data-testid="button-learn-more-mission">
                Learn More About Our Mission
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
