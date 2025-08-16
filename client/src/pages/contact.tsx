import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactMessageSchema, type InsertContactMessage } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Mail, MapPin, Users, Heart, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

export default function Contact() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertContactMessage>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContactMessage) => {
      return apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description: "Thank you for your message. We'll get back to you within 24 hours.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/contact-messages"] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContactMessage) => {
    contactMutation.mutate(data);
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="pt-24 pb-20 bg-neutral">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Contact Us</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Have questions about our mission, want to volunteer, or need more information? We'd love to hear from you.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4 mt-1">
                    <Mail className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Email Us</h3>
                    <p className="text-gray-600 mb-2">Get in touch for questions, partnerships, or volunteer opportunities</p>
                    <a 
                      href="mailto:renewedhorizonsproject@gmail.com" 
                      className="text-primary font-medium hover:text-primary/80 transition duration-200"
                      data-testid="link-email"
                    >
                      renewedhorizonsproject@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4 mt-1">
                    <MapPin className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Project Location</h3>
                    <p className="text-gray-600">
                      100-acre site near Rio Grande River<br />
                      South-Central Colorado<br />
                      (Exact address provided to donors)
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4 mt-1">
                    <Users className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Volunteer Opportunities</h3>
                    <p className="text-gray-600 mb-2">Join our construction teams, community outreach, or administrative support</p>
                    <a 
                      href="#volunteer" 
                      className="text-primary font-medium hover:text-primary/80 transition duration-200"
                      data-testid="link-volunteer"
                    >
                      Learn about volunteering
                    </a>
                  </div>
                </div>

                {/* Founder's Note */}
                <Card className="border-primary border-2">
                  <CardHeader>
                    <CardTitle className="text-lg text-primary">Founder's Note</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">
                      "After dealing with homelessness myself as a young adult, I know the struggle and want to help others find stable housing. I purchased this land with my own resources so every donation goes directly to building homes - not administrative costs or land acquisition. This is my commitment to transparency and your trust."
                    </p>
                    <div className="text-sm text-gray-500">
                      - Renewed Horizons Project Founder
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Stats */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Response Time</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">24hrs</div>
                        <div className="text-sm text-gray-600">Average Response</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">100%</div>
                        <div className="text-sm text-gray-600">Messages Answered</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-800">Send us a Message</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you as soon as possible.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name *</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Your full name" 
                              {...field}
                              data-testid="input-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email *</FormLabel>
                          <FormControl>
                            <Input 
                              type="email"
                              placeholder="your.email@example.com" 
                              {...field}
                              data-testid="input-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="subject"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Subject</FormLabel>
                          <FormControl>
                            <Select onValueChange={field.onChange} value={field.value || ""}>
                              <SelectTrigger data-testid="select-subject">
                                <SelectValue placeholder="Select a topic" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="donation">Questions about donations</SelectItem>
                                <SelectItem value="volunteer">Volunteer opportunities</SelectItem>
                                <SelectItem value="partnership">Partnership inquiry</SelectItem>
                                <SelectItem value="media">Media inquiry</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message *</FormLabel>
                          <FormControl>
                            <Textarea 
                              rows={5}
                              placeholder="Tell us how we can help you or how you'd like to help us..."
                              className="resize-vertical"
                              {...field}
                              data-testid="textarea-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      className="w-full bg-primary text-white hover:bg-primary/90 text-lg font-semibold py-4 shadow-md"
                      disabled={contactMutation.isPending}
                      data-testid="button-send-message"
                    >
                      {contactMutation.isPending ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </Form>

                <div className="mt-6 text-center">
                  <p className="text-sm text-gray-600">
                    We typically respond within 24 hours
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Additional Information */}
          <div className="mt-16 grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl flex items-center">
                  <Heart className="w-5 h-5 mr-2 text-primary" />
                  Ways to Get Involved
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-gray-600">
                  <li><strong>Donate:</strong> Financial contributions for building materials and infrastructure</li>
                  <li><strong>Volunteer:</strong> Construction, landscaping, and community support</li>
                  <li><strong>Partner:</strong> Collaborate with your organization or business</li>
                  <li><strong>Spread the word:</strong> Share our mission with your network</li>
                  <li><strong>Professional services:</strong> Offer expertise in construction, legal, or nonprofit management</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">How much of my donation goes to building?</h4>
                    <p className="text-sm text-gray-600">100% goes to construction since the land is already owned.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Can I visit the site?</h4>
                    <p className="text-sm text-gray-600">Yes! We organize regular donor and volunteer site visits.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Is this a registered 501(c)(3)?</h4>
                    <p className="text-sm text-gray-600">Yes, all donations are tax-deductible.</p>
                  </div>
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
