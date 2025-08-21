import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Rocket, Star, Crown, Users } from "lucide-react";

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 28,
    hours: 14,
    minutes: 32,
    seconds: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const benefits = [
    {
      icon: Star,
      title: "Early Bird Pricing",
      description: "50% off first year subscription"
    },
    {
      icon: Crown,
      title: "Exclusive Features",
      description: "Access to beta features first"
    },
    {
      icon: Users,
      title: "VIP Community",
      description: "Join our exclusive Discord"
    }
  ];

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-brand-purple via-brand-accent to-brand-blue relative overflow-hidden">
      {/* Enhanced background with animated elements */}
      <div className="absolute inset-0 bg-black/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(255,255,255,0.1)_0%,transparent_50%),radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.05)_0%,transparent_50%)]" />
      
      {/* Floating elements */}
      <motion.div 
        className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute top-32 right-16 w-16 h-16 bg-white/10 rounded-full blur-xl"
        animate={{ y: [0, 15, 0], x: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-12"
        >
          <motion.span 
            className="inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur-md rounded-full text-white font-semibold text-sm mb-8 border border-white/30"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Rocket className="mr-2 h-4 w-4" />
            Launching Soon
          </motion.span>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 tracking-tight">
            Get Early Access
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto mb-16 leading-relaxed font-medium">
            Join thousands of students and educators who are already on the waitlist. Be among the first to experience the future of learning.
          </p>
        </motion.div>
        
        {/* Enhanced Countdown Timer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mb-16"
        >
          <h3 className="text-xl lg:text-2xl font-semibold text-white mb-8">Launch countdown</h3>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 max-w-lg mx-auto">
            {Object.entries(timeLeft).map(([unit, value], index) => (
              <motion.div 
                key={unit} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -4 }}
                className="bg-white/15 backdrop-blur-xl border border-white/30 rounded-2xl p-4 sm:p-6 text-center min-w-[75px] sm:min-w-[90px] shadow-2xl group"
              >
                <motion.div 
                  key={value}
                  initial={{ scale: 1.3, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white group-hover:text-yellow-300 transition-colors duration-200"
                >
                  {value.toString().padStart(2, '0')}
                </motion.div>
                <div className="text-xs sm:text-sm text-white/90 capitalize font-medium mt-2 group-hover:text-white transition-colors duration-200">
                  {unit}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="text-center"
            >
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                <benefit.icon className="text-white h-6 w-6" />
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">{benefit.title}</h4>
              <p className="text-white/80">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
