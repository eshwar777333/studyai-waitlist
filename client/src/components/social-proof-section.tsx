import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Jane Smith",
    role: "Computer Science Student",
    initials: "JS",
    content: "This AI-powered approach to learning is exactly what I've been looking for. Can't wait for the launch!",
    gradient: "from-brand-purple to-brand-blue"
  },
  {
    name: "Dr. Mike Davis",
    role: "Professor",
    initials: "MD",
    content: "As an educator, I'm excited about the potential to create personalized learning experiences at scale.",
    gradient: "from-green-500 to-emerald-600"
  },
  {
    name: "Alex Liu",
    role: "Graduate Student",
    initials: "AL",
    content: "The concept of AI-generated study materials from any content is revolutionary. Signing up immediately!",
    gradient: "from-amber-500 to-orange-600"
  }
];

const placeholderLogos = [
  "University", "College", "School", "Academy", "Institute", "Learning"
];

export function SocialProofSection() {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-white/50 via-gray-50/50 to-white/50 dark:from-slate-900/50 dark:via-slate-800/50 dark:to-slate-900/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            <span className="gradient-text">Trusted by Students & Educators</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Join thousands who are already transforming their learning experience
          </p>
        </motion.div>
        
        {/* Placeholder Logos */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center opacity-60 mb-16"
        >
          {placeholderLogos.map((logo, index) => (
            <div key={logo} className="flex items-center justify-center p-4">
              <div className="w-24 h-12 bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-center">
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{logo}</span>
              </div>
            </div>
          ))}
        </motion.div>
        
        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="glass-card p-6 rounded-xl hover-lift hover-glow"
            >
              <div className="flex items-center mb-4">
                <div className={`w-12 h-12 bg-gradient-to-r ${testimonial.gradient} rounded-full flex items-center justify-center text-white font-bold`}>
                  {testimonial.initials}
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300 italic">
                "{testimonial.content}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
