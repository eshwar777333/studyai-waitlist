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
    <section className="py-16 lg:py-24 bg-gradient-to-r from-brand-purple to-brand-blue relative overflow-hidden">
      <div className="absolute inset-0 bg-black/10" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <span className="inline-flex items-center px-4 py-2 bg-white/20 rounded-full text-white font-semibold text-sm mb-6">
            <Rocket className="mr-2 h-4 w-4" />
            Launching Soon
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Get Early Access
          </h2>
          <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto mb-12">
            Join thousands of students and educators who are already on the waitlist. Be among the first to experience the future of learning.
          </p>
        </motion.div>
        
        {/* Countdown Timer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <h3 className="text-xl font-semibold text-white mb-6">Launch countdown</h3>
          <div className="flex justify-center space-x-4 sm:space-x-6">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div key={unit} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 text-center min-w-[80px]">
                <motion.div 
                  key={value}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.2 }}
                  className="text-2xl sm:text-3xl font-bold text-white"
                >
                  {value.toString().padStart(2, '0')}
                </motion.div>
                <div className="text-sm text-white/80 capitalize">{unit}</div>
              </div>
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
