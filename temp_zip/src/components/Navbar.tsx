import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 py-5 bg-tech-bg/80 backdrop-blur-md border-b border-black/[0.03]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between w-full">
          {/* Left: Logo */}
          <div className="flex items-center gap-2">
            <img 
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260720_231726_cfd87878-a89a-4c28-98e3-8fba46654a9f.png" 
              alt="Techomax Solution" 
              className="h-10 sm:h-12 object-contain mix-blend-multiply" 
            />
          </div>

          {/* Center: Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            {['Services', 'Solutions', 'Portfolio', 'Technologies', 'About', 'Contact'].map((item) => (
              <a key={item} href="#" className="text-[15px] font-medium text-tech-navy/70 hover:text-tech-blue transition-colors">
                {item}
              </a>
            ))}
          </div>

          {/* Right: CTA */}
          <div className="hidden lg:flex items-center">
            <a href="#" className="px-5 py-2.5 rounded-full border border-tech-navy/10 text-[15px] font-medium text-tech-navy hover:border-tech-blue hover:text-tech-blue transition-all bg-white shadow-sm">
              Let's Talk
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full bg-tech-navy/5 text-tech-navy"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-0 left-0 w-full h-screen bg-tech-bg z-40 pt-28 px-6 flex flex-col gap-6 lg:hidden"
          >
            {['Services', 'Solutions', 'Portfolio', 'Technologies', 'About', 'Contact'].map((item) => (
              <a key={item} href="#" className="text-2xl font-bold text-tech-navy hover:text-tech-blue transition-colors">
                {item}
              </a>
            ))}
            <div className="mt-4 pt-6 border-t border-black/5">
              <a href="#" className="flex items-center justify-center w-full px-6 py-4 rounded-xl border-2 border-tech-blue text-tech-blue font-semibold text-lg">
                Let's Talk
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
