import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { CheckCircle, Home, Users, Leaf, Droplets, Mountain, Heart, Building, TreePine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";

export default function Mission() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="pt-24 pb-20 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Our Mission</h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              We believe everyone deserves a safe place to call home. Our comprehensive mission goes beyond just providing shelter—we're creating a pathway to dignity, independence, and hope for individuals experiencing homelessness in Colorado.
            </p>
          </div>

          {/* Vision Statement */}
          <Card className="mb-16 border-primary border-2">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-primary">Our Vision</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-lg text-gray-700 leading-relaxed">
                To create a self-sustaining tiny home community that serves as a model for addressing homelessness nationwide, where residents can rebuild their lives with dignity, purpose, and the support they need to thrive.
              </p>
            </CardContent>
          </Card>

          {/* The Land Section */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500" 
                alt="Colorado landscape with Rio Grande River" 
                className="rounded-xl shadow-lg w-full"
                data-testid="img-colorado-landscape-mission"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">The Perfect Location</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our nearly 100-acre property in south-central Colorado is strategically located near the Rio Grande River, providing natural beauty, water access, and the peaceful environment essential for healing and growth. The land is already owned and paid for, ensuring 100% of donations go directly to construction and infrastructure.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <CheckCircle className="text-primary text-xl mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800">Nearly 100 Acres of Pristine Land</h4>
                    <p className="text-gray-600">Completely owned and debt-free, providing security for residents</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Droplets className="text-primary text-xl mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800">Rio Grande River Access</h4>
                    <p className="text-gray-600">Natural water source and peaceful setting for reflection and healing</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mountain className="text-primary text-xl mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800">Peaceful Setting</h4>
                    <p className="text-gray-600">Inspiring Colorado countryside providing a therapeutic environment</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <TreePine className="text-primary text-xl mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800">Natural Privacy</h4>
                    <p className="text-gray-600">Surrounded by nature, offering dignity and space for residents</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Core Components */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">What We're Building</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-neutral">
                <CardHeader className="text-center">
                  <Home className="text-primary text-4xl mx-auto mb-4" />
                  <CardTitle className="text-xl">Individual Tiny Homes</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-4">
                    Each home will be 400-500 square feet, thoughtfully designed with:
                  </CardDescription>
                  <ul className="text-sm text-gray-600 space-y-2">
                    <li>• Private bedroom with storage</li>
                    <li>• Full bathroom with shower</li>
                    <li>• Efficient kitchenette</li>
                    <li>• Living area with workspace</li>
                    <li>• Climate control system</li>
                    <li>• Solar power integration</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="bg-neutral">
                <CardHeader className="text-center">
                  <Building className="text-primary text-4xl mx-auto mb-4" />
                  <CardTitle className="text-xl">Community Center</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-4">
                    A central hub for community activities and services:
                  </CardDescription>
                  <ul className="text-sm text-gray-600 space-y-2">
                    <li>• Shared kitchen and dining area</li>
                    <li>• Meeting and activity spaces</li>
                    <li>• Laundry facilities</li>
                    <li>• Computer lab and WiFi</li>
                    <li>• On-site support services</li>
                    <li>• Emergency shelter space</li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="bg-neutral">
                <CardHeader className="text-center">
                  <Leaf className="text-primary text-4xl mx-auto mb-4" />
                  <CardTitle className="text-xl">Sustainable Infrastructure</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-4">
                    Environmentally responsible systems for long-term success:
                  </CardDescription>
                  <ul className="text-sm text-gray-600 space-y-2">
                    <li>• Solar panel arrays</li>
                    <li>• Droplets well system</li>
                    <li>• Septic and waste management</li>
                    <li>• Organic garden spaces</li>
                    <li>• Rainwater collection</li>
                    <li>• Energy-efficient heating</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Support Services */}
          <div className="bg-white rounded-xl p-8 shadow-lg mb-20">
            <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Comprehensive Support Services</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-xl font-semibold text-primary mb-6">On-Site Services</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <Users className="text-primary mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Case Management</h4>
                      <p className="text-gray-600 text-sm">Individual support plans and goal setting</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Heart className="text-primary mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Mental Health Support</h4>
                      <p className="text-gray-600 text-sm">Counseling and wellness programs</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Building className="text-primary mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Life Skills Training</h4>
                      <p className="text-gray-600 text-sm">Financial literacy, job readiness, and daily living skills</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-primary mb-6">Community Partnerships</h3>
                <div className="space-y-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">Colorado Department of Human Services</h4>
                    <p className="text-gray-600 text-sm">Government support and resource coordination</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">Local Community College</h4>
                    <p className="text-gray-600 text-sm">Job training and educational programs</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">Regional Healthcare Network</h4>
                    <p className="text-gray-600 text-sm">Medical care and addiction recovery services</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Impact Goals */}
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Our Impact Goals</h2>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2" data-testid="goal-homes">50+</div>
                <div className="text-sm text-gray-600">Tiny Homes Built</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2" data-testid="goal-residents">100+</div>
                <div className="text-sm text-gray-600">Lives Transformed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2" data-testid="goal-employment">75%</div>
                <div className="text-sm text-gray-600">Employment Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2" data-testid="goal-housing">90%</div>
                <div className="text-sm text-gray-600">Permanent Housing Success</div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Ready to Help Us Build Hope?</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Every donation brings us closer to creating a community where homelessness becomes a temporary challenge, not a permanent condition.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/donate">
                <Button size="lg" className="bg-primary text-white hover:bg-primary/90" data-testid="button-donate-mission">
                  <Heart className="w-5 h-5 mr-2" />
                  Make a Donation
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white" data-testid="button-contact-mission">
                  Get Involved
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
