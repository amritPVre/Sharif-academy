import React, { useState } from 'react';

const Logo: React.FC = () => (
  <div className="flex items-center space-x-2">
    <svg width="40" height="40" viewBox="0 0 100 50" className="text-brand-orange" fill="currentColor">
      <path d="M0 25 C 20 0, 80 50, 100 25" fill="none" stroke="currentColor" strokeWidth="8"/>
    </svg>
    <span className="text-xl font-bold text-brand-dark-gray">
      SHARIF SAAB'S <span className="block font-semibold text-lg">ACADEMY</span>
    </span>
  </div>
);

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '#services', text: 'Services' },
    { href: '#why-us', text: 'Why Us' },
    { href: '#process', text: 'Process' },
    { href: '#study-aids', text: 'Study Aids' },
    { href: '#testimonials', text: 'Testimonials' },
    { href: '#schedule', text: 'Schedule' },
  ];

  return (
    <header className="bg-brand-white/80 backdrop-blur-lg sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#hero" aria-label="Homepage">
          <Logo />
        </a>
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-brand-dark-gray font-medium hover:text-brand-orange transition-colors duration-300">
              {link.text}
            </a>
          ))}
        </nav>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-brand-dark-gray focus:outline-none" aria-label="Toggle menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
            </svg>
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-brand-white shadow-lg">
          <nav className="flex flex-col items-center px-6 pt-2 pb-4 space-y-3">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="block w-full text-center py-2 text-brand-dark-gray font-medium hover:text-brand-orange hover:bg-gray-100 rounded transition-colors duration-300">
                {link.text}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
