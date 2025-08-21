import { motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { CheckCircle, XCircle, ArrowRight, Loader2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { insertWaitlistSignupSchema, type InsertWaitlistSignup } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export function WaitlistForm() {
  const { toast } = useToast();
  const [showSuccess, setShowSuccess] = useState(false);

  const form = useForm<InsertWaitlistSignup>({
    resolver: zodResolver(insertWaitlistSignupSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      role: "",
      newsletter: false,
    },
  });

  // Get waitlist count
  const { data: countData } = useQuery({
    queryKey: ["/api/waitlist/count"],
  });

  const joinWaitlistMutation = useMutation({
    mutationFn: async (data: InsertWaitlistSignup) => {
      const response = await apiRequest("POST", "/api/waitlist", data);
      return response.json();
    },
    onSuccess: () => {
      setShowSuccess(true);
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/waitlist/count"] });
      toast({
        title: "Welcome to the waitlist!",
        description: "Check your email for confirmation and updates.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Something went wrong",
        description: error.message || "Please try again or contact support.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertWaitlistSignup) => {
    joinWaitlistMutation.mutate(data);
  };

  if (showSuccess) {
    return (
      <section id="waitlist" className="py-16 lg:py-24 bg-gray-50 dark:bg-slate-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <Card className="bg-white dark:bg-gray-800 shadow-xl border border-gray-200 dark:border-gray-700">
              <CardContent className="p-12">
                <div className="flex items-center justify-center mb-6">
                  <CheckCircle className="h-16 w-16 text-green-500" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  You're on the list!
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                  Thanks for joining the SmartStudy AI waitlist. We'll notify you as soon as we launch!
                </p>
                <Button
                  onClick={() => setShowSuccess(false)}
                  variant="outline"
                  className="mx-auto"
                >
                  Join Another Person
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="waitlist" className="py-24 lg:py-36 bg-gradient-to-br from-gray-50 via-white to-purple-50/30 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(139,92,246,0.05)_0%,transparent_50%),radial-gradient(circle_at_80%_50%,rgba(59,130,246,0.05)_0%,transparent_50%)]" />
      
      <div className="relative container-mobile">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6"
          >
            <span className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-brand-purple/10 to-brand-blue/10 dark:from-brand-purple/20 dark:to-brand-blue/20 rounded-full text-brand-purple dark:text-brand-blue font-semibold text-sm border border-brand-purple/20 dark:border-brand-blue/20 backdrop-blur-sm">
              🎯 Early Access Available
            </span>
          </motion.div>
          
          <h2 className="mobile-subheading font-bold text-gray-900 dark:text-white mb-4 sm:mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-brand-purple to-brand-blue bg-clip-text text-transparent">
              Join the Waitlist
            </span>
          </h2>
          <p className="mobile-body text-gray-600 dark:text-gray-300 max-w-3xl mx-auto font-medium">
            Be the first to know when SmartStudy AI launches. No spam, just updates.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="relative group"
        >
          {/* Hover glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-brand-purple to-brand-blue rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition duration-500" />
          
          <Card className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 rounded-3xl overflow-hidden group-hover:shadow-3xl transition-all duration-500">
            {/* Top accent bar */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-purple via-brand-accent to-brand-blue"></div>
            
            <CardContent className="p-6 sm:p-8 lg:p-12">
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 sm:space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      placeholder="Enter your first name"
                      {...form.register("firstName")}
                      className={`mobile-input ${form.formState.errors.firstName ? "border-red-500" : ""}`}
                    />
                    {form.formState.errors.firstName && (
                      <p className="text-sm text-red-500">{form.formState.errors.firstName.message}</p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      placeholder="Enter your last name"
                      {...form.register("lastName")}
                      className={`mobile-input ${form.formState.errors.lastName ? "border-red-500" : ""}`}
                    />
                    {form.formState.errors.lastName && (
                      <p className="text-sm text-red-500">{form.formState.errors.lastName.message}</p>
                    )}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    {...form.register("email")}
                    className={`mobile-input ${form.formState.errors.email ? "border-red-500" : ""}`}
                  />
                  {form.formState.errors.email && (
                    <p className="text-sm text-red-500">{form.formState.errors.email.message}</p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="role">I am a...</Label>
                  <Select onValueChange={(value) => form.setValue("role", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="student">Student</SelectItem>
                      <SelectItem value="educator">Educator</SelectItem>
                      <SelectItem value="parent">Parent</SelectItem>
                      <SelectItem value="professional">Professional</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="newsletter"
                    onCheckedChange={(checked) => form.setValue("newsletter", !!checked)}
                  />
                  <Label htmlFor="newsletter" className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    I'd like to receive updates about new features and educational tips (optional)
                  </Label>
                </div>
                
                <Button
                  type="submit"
                  disabled={joinWaitlistMutation.isPending}
                  size="lg"
                  className="touch-friendly-button w-full bg-gradient-to-r from-brand-purple to-brand-accent hover:from-brand-accent hover:to-purple-700 text-white font-semibold text-base sm:text-lg shadow-lg hover:shadow-2xl transform hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300 group mt-2 focus-ring"
                >
                  {joinWaitlistMutation.isPending ? (
                    <>
                      <Loader2 className="mr-3 h-5 w-5 animate-spin" />
                      Joining Waitlist...
                    </>
                  ) : (
                    <>
                      <span>Join the Waitlist</span>
                      <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
          
          {/* Waitlist Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 text-center"
          >
            <div className="inline-flex items-center px-6 py-3 bg-white dark:bg-gray-800 rounded-full shadow-md border border-gray-200 dark:border-gray-700">
              <Users className="text-brand-purple mr-2 h-5 w-5" />
              <span className="text-gray-600 dark:text-gray-300 mr-1">Join</span>
              <span className="font-bold text-brand-purple">
                {(countData as { count?: number })?.count ? (countData as { count: number }).count.toLocaleString() : "2,847"}
              </span>
              <span className="text-gray-600 dark:text-gray-300 ml-1">students already on the waitlist</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
