import { motion } from "framer-motion";
import { CreditCard, HelpCircle, FileText, Table } from "lucide-react";

const features = [
  {
    icon: CreditCard,
    title: "AI Flashcards",
    description: "Automatically generate flashcards from any text, PDF, or video. Our AI extracts key concepts and creates memorable cards.",
    gradient: "from-brand-purple to-brand-accent"
  },
  {
    icon: HelpCircle,
    title: "Smart Quizzes",
    description: "Adaptive quizzes that adjust difficulty based on your performance. Track progress and identify knowledge gaps.",
    gradient: "from-blue-500 to-indigo-600"
  },
  {
    icon: FileText,
    title: "AI Summaries",
    description: "Get concise, intelligent summaries of complex materials. Perfect for quick review and exam preparation.",
    gradient: "from-green-500 to-emerald-600"
  },
  {
    icon: Table,
    title: "Mind Maps",
    description: "Visual tree diagrams and mind maps that connect concepts. Understand relationships and improve retention.",
    gradient: "from-amber-500 to-orange-600"
  }
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(139,92,246,0.05)_0%,transparent_50%),radial-gradient(circle_at_70%_60%,rgba(59,130,246,0.05)_0%,transparent_50%)]" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6"
          >
            <span className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-brand-purple/10 to-brand-blue/10 dark:from-brand-purple/20 dark:to-brand-blue/20 rounded-full text-brand-purple dark:text-brand-blue font-semibold text-sm border border-brand-purple/20 dark:border-brand-blue/20 backdrop-blur-sm">
              ✨ AI-Powered Features
            </span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 dark:from-white dark:via-gray-200 dark:to-white bg-clip-text text-transparent">
              Powerful AI Features
            </span>
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed font-medium">
            Transform any content into personalized learning materials with our cutting-edge AI technology
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              whileHover={{ 
                y: -12, 
                scale: 1.02,
                transition: { type: "spring", stiffness: 400, damping: 25 }
              }}
              whileTap={{ scale: 0.98 }}
              className="group relative"
            >
              {/* Hover glow effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-purple to-brand-blue rounded-3xl opacity-0 group-hover:opacity-20 blur transition duration-300" />
              
              <div className="relative bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl p-8 lg:p-10 rounded-3xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 transition-all duration-500 group-hover:shadow-2xl group-hover:border-brand-purple/30 dark:group-hover:border-brand-blue/30">
                <div className={`w-18 h-18 lg:w-20 lg:h-20 bg-gradient-to-br ${feature.gradient} rounded-2xl lg:rounded-3xl flex items-center justify-center mb-6 mx-auto shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}>
                  <feature.icon className="text-white h-8 w-8 lg:h-10 lg:w-10 group-hover:animate-pulse" />
                </div>
                
                <h3 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center group-hover:text-brand-purple dark:group-hover:text-brand-blue transition-colors duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed font-medium group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors duration-300">
                  {feature.description}
                </p>
                
                {/* Subtle bottom accent */}
                <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r ${feature.gradient} rounded-full group-hover:w-1/2 transition-all duration-300`} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
