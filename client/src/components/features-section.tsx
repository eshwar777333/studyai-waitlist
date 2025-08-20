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
    <section id="features" className="py-16 lg:py-24 bg-white dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Powerful AI Features
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Transform any content into personalized learning materials with our cutting-edge AI technology
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 transition-all duration-300 hover:shadow-xl"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 mx-auto`}>
                <feature.icon className="text-white h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 text-center">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
