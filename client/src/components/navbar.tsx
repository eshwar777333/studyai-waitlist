import { Brain, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/ui/theme-provider";

export function Navbar() {
  const { theme, setTheme } = useTheme();

  const scrollToWaitlist = () => {
    const element = document.getElementById('waitlist');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-brand-purple via-brand-accent to-brand-blue rounded-xl flex items-center justify-center shadow-lg">
              <Brain className="text-white w-5 h-5" />
            </div>
            <span className="text-xl lg:text-2xl font-bold bg-gradient-to-r from-brand-purple to-brand-blue bg-clip-text text-transparent">
              SmartStudy AI
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="h-10 w-10 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
            <Button 
              onClick={scrollToWaitlist}
              className="bg-gradient-to-r from-brand-purple to-brand-accent hover:from-brand-accent hover:to-purple-700 text-white px-6 py-2.5 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 hidden sm:flex"
            >
              Join Waitlist
            </Button>
            <Button 
              onClick={scrollToWaitlist}
              size="sm"
              className="bg-gradient-to-r from-brand-purple to-brand-accent hover:from-brand-accent hover:to-purple-700 text-white rounded-lg font-semibold sm:hidden"
            >
              Join
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
