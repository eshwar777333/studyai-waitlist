import { motion } from "framer-motion";
import { Rocket, Brain, FileText, HelpCircle, Table, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const scrollToWaitlist = () => {
    const element = document.getElementById('waitlist');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToFeatures = () => {
    const element = document.getElementById('features');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(139,92,246,0.1)_0%,transparent_50%),radial-gradient(circle_at_75%_75%,rgba(59,130,246,0.1)_0%,transparent_50%)]" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6">
            <span className="block text-gray-900 dark:text-white mb-2">Learn Smarter.</span>
            <span className="block text-gray-900 dark:text-white mb-2">Faster.</span>
            <span className="block bg-gradient-to-r from-brand-purple to-brand-blue bg-clip-text text-transparent">
              With AI.
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Revolutionary AI-powered learning platform that creates personalized flashcards, quizzes, and study materials from any content in seconds.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              onClick={scrollToWaitlist}
              className="bg-gradient-to-r from-brand-purple to-brand-accent hover:from-brand-accent hover:to-purple-700 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
            >
              <Rocket className="mr-2 h-5 w-5" />
              Join the Waitlist
            </Button>
            <Button
              variant="outline"
              onClick={scrollToFeatures}
              className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Learn More
            </Button>
          </div>
        </motion.div>
        
        {/* Hero Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative max-w-4xl mx-auto"
        >
          {/* Floating AI brain icon */}
          <motion.div 
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-gradient-to-r from-brand-purple to-brand-blue rounded-full flex items-center justify-center shadow-lg"
          >
            <Brain className="text-white h-8 w-8" />
          </motion.div>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-200 dark:border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div 
                whileHover={{ y: -4 }}
                className="bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900 dark:to-purple-800 p-4 rounded-xl"
              >
                <div className="w-8 h-8 bg-purple-500 rounded-lg mb-3 flex items-center justify-center">
                  <CreditCard className="text-white h-4 w-4" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">AI Flashcards</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Automatically generated</p>
              </motion.div>
              
              <motion.div 
                whileHover={{ y: -4 }}
                className="bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 p-4 rounded-xl"
              >
                <div className="w-8 h-8 bg-blue-500 rounded-lg mb-3 flex items-center justify-center">
                  <HelpCircle className="text-white h-4 w-4" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Smart Quizzes</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Adaptive difficulty</p>
              </motion.div>
              
              <motion.div 
                whileHover={{ y: -4 }}
                className="bg-gradient-to-br from-green-100 to-green-200 dark:from-green-900 dark:to-green-800 p-4 rounded-xl"
              >
                <div className="w-8 h-8 bg-green-500 rounded-lg mb-3 flex items-center justify-center">
                  <Table className="text-white h-4 w-4" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Mind Maps</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Visual connections</p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
