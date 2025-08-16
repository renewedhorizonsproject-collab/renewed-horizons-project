import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import DonationProgress from "@/components/donation-progress";
import { useState, useEffect } from "react";
import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { Heart, Hammer, Wrench, Zap, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link } from "wouter";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

// Make sure to call `loadStripe` outside of a component's render to avoid
// recreating the `Stripe` object on every render.
if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const CheckoutForm = ({ amount }: { amount: number }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.origin + "/donate",
      },
    });

    setIsProcessing(false);

    if (error) {
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Payment Successful",
        description: "Thank you for your donation to the Renewed Horizons Project!",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />
      <Button
        type="submit"
        className="w-full bg-primary text-white hover:bg-primary/90 text-lg font-semibold py-4 shadow-md"
        disabled={!stripe || isProcessing}
        data-testid="button-donate-submit"
      >
        <Heart className="w-5 h-5 mr-2" />
        {isProcessing ? 'Processing...' : `Donate $${amount}`}
      </Button>
    </form>
  );
};

export default function Donate() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [frequency, setFrequency] = useState("one-time");
  const [clientSecret, setClientSecret] = useState("");
  const [showPayment, setShowPayment] = useState(false);

  const predefinedAmounts = [50, 100, 250, 500];

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount(amount.toString());
  };

  const handleCustomAmountChange = (value: string) => {
    setCustomAmount(value);
    setSelectedAmount(null);
  };

  const handleDonate = async () => {
    const amount = parseFloat(customAmount);
    if (!amount || amount < 1) {
      alert('Please enter a valid donation amount of at least $1');
      return;
    }

    try {
      const response = await apiRequest("POST", "/api/create-payment-intent", { 
        amount: amount 
      });
      const data = await response.json();
      setClientSecret(data.clientSecret);
      setShowPayment(true);
    } catch (error) {
      console.error('Error creating payment intent:', error);
      alert('There was an error setting up the payment. Please try again.');
    }
  };

  const donationAmount = parseFloat(customAmount) || 0;

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="pt-24 pb-20 bg-gradient-to-b from-green-50 to-neutral">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Help Us Reach Our First Goal</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We need $20,000 to install a well and septic system - the essential infrastructure that will allow us to start building tiny homes. Your donation goes directly toward this critical infrastructure and building homes for those in need.
            </p>
          </div>

          {/* Donation Progress Tracker */}
          <div className="mb-16">
            <DonationProgress goal={20000} />
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Donation Form */}
            <div>
              <Card className="shadow-lg">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl text-gray-800">Make a Donation</CardTitle>
                  <CardDescription>Choose an amount or enter a custom donation</CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Predefined Amount Buttons */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {predefinedAmounts.map((amount) => (
                      <Button
                        key={amount}
                        variant={selectedAmount === amount ? "default" : "outline"}
                        className={`p-4 text-center font-semibold ${
                          selectedAmount === amount
                            ? "bg-primary text-white"
                            : "border-gray-200 hover:border-primary hover:bg-primary hover:text-white"
                        }`}
                        onClick={() => handleAmountSelect(amount)}
                        data-testid={`button-amount-${amount}`}
                      >
                        ${amount}
                      </Button>
                    ))}
                  </div>

                  {/* Custom Amount Input */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Custom Amount</label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
                      <Input
                        type="number"
                        placeholder="0.00"
                        value={customAmount}
                        onChange={(e) => handleCustomAmountChange(e.target.value)}
                        className="pl-10"
                        data-testid="input-custom-amount"
                      />
                    </div>
                  </div>

                  {/* Frequency Selection */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Donation Frequency</label>
                    <Select value={frequency} onValueChange={setFrequency}>
                      <SelectTrigger data-testid="select-frequency">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="one-time">One-time donation</SelectItem>
                        <SelectItem value="monthly">Monthly recurring</SelectItem>
                        <SelectItem value="quarterly">Quarterly recurring</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Donate Button */}
                  {!showPayment ? (
                    <Button
                      className="w-full bg-primary text-white hover:bg-primary/90 text-lg font-semibold py-4 shadow-md"
                      onClick={handleDonate}
                      data-testid="button-donate-submit"
                      disabled={!customAmount || parseFloat(customAmount) < 1}
                    >
                      <Heart className="w-5 h-5 mr-2" />
                      Continue to Payment
                    </Button>
                  ) : null}

                  {/* Stripe Payment Form */}
                  {showPayment && clientSecret && (
                    <div className="mt-6 p-4 border rounded-lg bg-gray-50">
                      <h3 className="text-lg font-semibold mb-4">Complete Your Donation</h3>
                      <Elements stripe={stripePromise} options={{ clientSecret }}>
                        <CheckoutForm amount={donationAmount} />
                      </Elements>
                      <Button
                        variant="ghost"
                        onClick={() => {
                          setShowPayment(false);
                          setClientSecret("");
                        }}
                        className="mt-4 text-sm"
                      >
                        ← Back to amount selection
                      </Button>
                    </div>
                  )}

                  {/* Security Notice */}
                  <div className="mt-6 text-center">
                    <p className="text-sm text-gray-600 mb-2">Secure donation processing</p>
                    <div className="flex justify-center items-center space-x-4 text-gray-400">
                      <i className="fab fa-cc-visa text-2xl"></i>
                      <i className="fab fa-cc-mastercard text-2xl"></i>
                      <i className="fab fa-cc-amex text-2xl"></i>
                      <i className="fab fa-paypal text-2xl"></i>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Side Information */}
            <div className="space-y-8">
              {/* How Donations Help */}
              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg">How Your Donation Helps</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
                      <Hammer className="text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800">$50 - Well Installation</div>
                      <div className="text-sm text-gray-600">Helps fund drilling and water system setup</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
                      <Wrench className="text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800">$250 - Septic System</div>
                      <div className="text-sm text-gray-600">Essential waste management infrastructure</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
                      <Zap className="text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800">$500 - Infrastructure Fund</div>
                      <div className="text-sm text-gray-600">Major contribution toward our $20K goal</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Fund Transparency */}
              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg">Fund Transparency</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Well Installation</span>
                    <span className="font-semibold text-gray-800">60%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{width: "60%"}}></div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Septic System</span>
                    <span className="font-semibold text-gray-800">30%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-accent h-2 rounded-full" style={{width: "30%"}}></div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Permits & Professional Services</span>
                    <span className="font-semibold text-gray-800">10%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-secondary h-2 rounded-full" style={{width: "10%"}}></div>
                  </div>
                  
                  <p className="text-sm text-gray-600 mt-4 pt-4 border-t">
                    Your donations fund infrastructure and home construction
                  </p>
                </CardContent>
              </Card>

              {/* Building Progress Image */}
              <Card className="shadow-md">
                <CardContent className="p-0">
                  <img 
                    src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300" 
                    alt="Construction materials and building supplies" 
                    className="w-full h-32 object-cover rounded-t-lg"
                    data-testid="img-construction-materials"
                  />
                  <div className="p-6">
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">Building Progress</h4>
                    <p className="text-sm text-gray-600">
                      We'll share regular updates showing exactly how your donations are being used to build homes and infrastructure.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Founder's Promise */}
              <Card className="border-primary border-2 shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg text-primary">Founder's Promise</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    "After dealing with homelessness myself as a young adult, I know the struggle and want to help others find stable housing. I'm committed to using donations efficiently for infrastructure and construction, with minimal administrative overhead going toward our $20,000 goal for well and septic installation."
                  </p>
                  <p className="text-sm text-gray-500 italic">
                    - Renewed Horizons Project Founder
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Newsletter Signup */}
          <Card className="bg-primary text-white mt-16">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Stay Updated</CardTitle>
              <CardDescription className="text-green-100">
                Get the latest progress updates and see how your donations are making a difference
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="max-w-md mx-auto flex gap-4">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-white text-gray-800"
                  data-testid="input-newsletter-email"
                />
                <Button
                  variant="secondary"
                  className="bg-white text-primary hover:bg-gray-100"
                  data-testid="button-newsletter-subscribe"
                >
                  Subscribe
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
