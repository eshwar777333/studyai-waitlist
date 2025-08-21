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
    <section className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-36 lg:pb-28 xl:pt-44 xl:pb-36 overflow-hidden min-h-screen flex items-center">
      {/* Enhanced Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.15)_0%,transparent_50%),radial-gradient(ellipse_at_80%_20%,rgba(59,130,246,0.15)_0%,transparent_50%),radial-gradient(ellipse_at_20%_80%,rgba(168,85,247,0.10)_0%,transparent_50%)]" />
      
      <div className="relative w-full container-mobile text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6"
          >
            <span className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-brand-purple/10 to-brand-blue/10 dark:from-brand-purple/20 dark:to-brand-blue/20 rounded-full text-brand-purple dark:text-brand-blue font-semibold text-sm border border-brand-purple/20 dark:border-brand-blue/20 backdrop-blur-sm">
              🚀 Coming Soon - Join the Revolution
            </span>
          </motion.div>
          
          <h1 className="mobile-heading font-bold mb-8 sm:mb-10 md:mb-12">
            <motion.span 
              className="block text-gray-900 dark:text-white mb-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Learn Smarter.
            </motion.span>
            <motion.span 
              className="block text-gray-900 dark:text-white mb-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Faster.
            </motion.span>
            <motion.span 
              className="block bg-gradient-to-r from-brand-purple via-brand-accent to-brand-blue bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              With AI.
            </motion.span>
          </h1>
          
          <motion.p 
            className="mobile-body text-gray-600 dark:text-gray-300 mb-10 sm:mb-12 md:mb-14 max-w-3xl mx-auto font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Revolutionary AI-powered learning platform that creates personalized flashcards, quizzes, and study materials from any content in seconds.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-16 sm:mb-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <Button
              onClick={scrollToWaitlist}
              size="lg"
              className="touch-friendly-button bg-gradient-to-r from-brand-purple to-brand-accent hover:from-brand-accent hover:to-purple-700 text-white font-semibold text-base sm:text-lg shadow-lg hover:shadow-2xl transform hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300 group w-full sm:w-auto sm:min-w-[220px] focus-ring"
            >
              <Rocket className="mr-2 h-5 w-5 group-hover:animate-bounce" />
              Join the Waitlist
            </Button>
            <Button
              variant="outline"
              onClick={scrollToFeatures}
              size="lg"
              className="touch-friendly-button bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-gray-900 dark:text-white border-2 border-gray-300 dark:border-gray-600 font-semibold text-base sm:text-lg hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-brand-purple/50 dark:hover:border-brand-blue/50 transition-all duration-300 w-full sm:w-auto sm:min-w-[220px] focus-ring"
            >
              Learn More
            </Button>
          </motion.div>
        </motion.div>
        
        {/* Enhanced Hero Visual */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Floating AI brain icon */}
          <motion.div 
            animate={{ 
              y: [-15, 15, -15],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-20 h-20 bg-gradient-to-r from-brand-purple via-brand-accent to-brand-blue rounded-full flex items-center justify-center shadow-2xl ring-4 ring-white/20 dark:ring-gray-800/30 z-10"
          >
            <Brain className="text-white h-10 w-10" />
          </motion.div>
          
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-12 border border-gray-200/50 dark:border-gray-700/50 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-purple via-brand-accent to-brand-blue opacity-60"></div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              <motion.div 
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="bg-gradient-to-br from-purple-100 via-purple-50 to-purple-200 dark:from-purple-900/50 dark:via-purple-800/30 dark:to-purple-700/50 p-6 rounded-2xl group cursor-pointer border border-purple-200/50 dark:border-purple-700/30"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl mb-4 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                  <CreditCard className="text-white h-6 w-6" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2 text-lg">AI Flashcards</h3>
                <p className="text-gray-600 dark:text-gray-300 font-medium">Auto-generated from any content</p>
              </motion.div>
              
              <motion.div 
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="bg-gradient-to-br from-blue-100 via-blue-50 to-blue-200 dark:from-blue-900/50 dark:via-blue-800/30 dark:to-blue-700/50 p-6 rounded-2xl group cursor-pointer border border-blue-200/50 dark:border-blue-700/30"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl mb-4 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                  <HelpCircle className="text-white h-6 w-6" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2 text-lg">Smart Quizzes</h3>
                <p className="text-gray-600 dark:text-gray-300 font-medium">Adaptive difficulty system</p>
              </motion.div>
              
              <motion.div 
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="bg-gradient-to-br from-emerald-100 via-emerald-50 to-emerald-200 dark:from-emerald-900/50 dark:via-emerald-800/30 dark:to-emerald-700/50 p-6 rounded-2xl group cursor-pointer border border-emerald-200/50 dark:border-emerald-700/30 sm:col-span-2 lg:col-span-1"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl mb-4 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                  <Table className="text-white h-6 w-6" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2 text-lg">Mind Maps</h3>
                <p className="text-gray-600 dark:text-gray-300 font-medium">Visual learning connections</p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
