import { Link } from "wouter";
import { Heart, ArrowDown, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const scrollToMission = () => {
    const missionSection = document.getElementById("mission");
    if (missionSection) {
      missionSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="pt-16 bg-gradient-to-b from-green-50 to-neutral">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 leading-tight">
              Building Hope, Creating Homes
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Help us reach our first milestone: $100,000 to purchase nearly 100 acres of beautiful Colorado land near the Rio Grande River. Once we secure the land, we'll immediately begin infrastructure development and building tiny homes for those in need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link href="/donate">
                <Button 
                  size="lg" 
                  className="bg-primary text-white hover:bg-primary/90 text-lg font-semibold shadow-md"
                  data-testid="button-donate-hero"
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Donate Today
                </Button>
              </Link>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-white text-lg font-semibold"
                onClick={scrollToMission}
                data-testid="button-learn-more"
              >
                <ArrowDown className="w-5 h-5 mr-2" />
                Learn More
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary" data-testid="stat-acres">~100</div>
                <div className="text-sm text-gray-600">Acres Ready</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary" data-testid="stat-goal">$100K</div>
                <div className="text-sm text-gray-600">First Goal</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary" data-testid="stat-percentage">100%</div>
                <div className="text-sm text-gray-600">Goes to Building</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1571055107559-3e67626fa8be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Tiny home with solar panels" 
              className="rounded-2xl shadow-2xl w-full"
              data-testid="img-hero"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-center">
                <Leaf className="text-primary text-2xl mr-3" />
                <div>
                  <div className="font-semibold text-gray-800">Sustainable Living</div>
                  <div className="text-sm text-gray-600">Solar powered & eco-friendly</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
