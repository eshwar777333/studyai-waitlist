import { Brain } from "lucide-react";
import { FaInstagram, FaDiscord, FaHeart } from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";

const footerLinks = {
  product: [
    { name: "Features", href: "#features" },
    { name: "Join Waitlist", href: "#waitlist" },
    { name: "Roadmap", href: "https://smartstudy-ai.com/roadmap" },
    { name: "Pricing", href: "https://smartstudy-ai.com/pricing" }
  ],
  support: [
    { name: "Help Center", href: "#" },
    { name: "Contact Us", href: "#" },
    { name: "Community", href: "#" },
    { name: "Status", href: "#" }
  ],
  legal: [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Cookie Policy", href: "#" },
    { name: "GDPR", href: "#" }
  ]
};

const socialLinks = [
  { icon: RiTwitterXFill, href: "https://x.com/smartstudyai", label: "X (Twitter)" },
  { icon: FaInstagram, href: "https://instagram.com/smartstudyai", label: "Instagram" },
  { icon: FaDiscord, href: "https://discord.gg/smartstudyai", label: "Discord" }
];

export function Footer() {
  const scrollToSection = (href: string) => {
    if (href.startsWith('#') && href.length > 1) {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: 'smooth' });
    } else if (href.startsWith('https://')) {
      window.open(href, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <footer className="bg-slate-900/95 dark:bg-slate-950/95 text-white py-12 lg:py-16 backdrop-blur-xl border-t border-slate-700/50 dark:border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 gradient-brand rounded-lg flex items-center justify-center shadow-lg">
                <Brain className="text-white w-4 h-4" />
              </div>
              <span className="text-xl font-bold gradient-text">SmartStudy AI</span>
            </div>
            <p className="text-gray-400 mb-6">
              Revolutionizing learning with AI-powered study tools for students and educators worldwide.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 glass-button rounded-full flex items-center justify-center hover-glow transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          
          {/* Product */}
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-gray-400">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="hover:text-white transition-colors text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-400">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 SmartStudy AI. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm mt-4 md:mt-0 flex items-center">
            Made with <FaHeart className="text-red-500 mx-1" /> for learners everywhere
          </p>
        </div>
      </div>
    </footer>
  );
}
