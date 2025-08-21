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
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-white to-purple-50/50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.15)_0%,transparent_50%),radial-gradient(ellipse_at_80%_20%,rgba(59,130,246,0.15)_0%,transparent_50%),radial-gradient(ellipse_at_20%_80%,rgba(168,85,247,0.10)_0%,transparent_50%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.25)_0%,transparent_50%),radial-gradient(ellipse_at_80%_20%,rgba(59,130,246,0.25)_0%,transparent_50%),radial-gradient(ellipse_at_20%_80%,rgba(168,85,247,0.20)_0%,transparent_50%)]" />
      
      {/* Floating orbs for enhanced visual appeal */}
      <motion.div 
        className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-brand-purple/20 to-brand-blue/20 rounded-full blur-3xl"
        animate={{ y: [0, -30, 0], x: [0, 20, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute top-40 right-16 w-24 h-24 bg-gradient-to-r from-brand-accent/20 to-brand-purple/20 rounded-full blur-3xl"
        animate={{ y: [0, 25, 0], x: [0, -15, 0], scale: [1, 0.9, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-32 left-1/4 w-20 h-20 bg-gradient-to-r from-brand-blue/20 to-brand-accent/20 rounded-full blur-3xl"
        animate={{ y: [0, -20, 0], x: [0, 10, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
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
            <span className="inline-flex items-center px-6 py-3 glass-button rounded-full font-semibold text-sm hover-glow">
              🚀 Coming Soon - Join the Revolution
            </span>
          </motion.div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-10 tracking-tight leading-[1.1]">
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
              className="block gradient-text"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              With AI.
            </motion.span>
          </h1>
          
          <motion.p 
            className="text-lg sm:text-xl lg:text-2xl text-gray-600 dark:text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Revolutionary AI-powered learning platform that creates personalized flashcards, quizzes, and study materials from any content in seconds.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <Button
              onClick={scrollToWaitlist}
              size="lg"
              className="btn-primary px-8 py-4 rounded-2xl text-lg min-w-[200px] pulse-glow group"
            >
              <Rocket className="mr-2 h-5 w-5 group-hover:animate-bounce" />
              Join the Waitlist
            </Button>
            <Button
              variant="outline"
              onClick={scrollToFeatures}
              size="lg"
              className="btn-secondary px-8 py-4 rounded-2xl text-lg min-w-[200px]"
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
