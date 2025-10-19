import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-navy text-brand-white">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-8">
          <div>
            <h3 className="text-2xl font-bold">Sharif Saab's Academy</h3>
            <p className="text-gray-400 mt-1">Excellence in Physics & Math Tutoring</p>
          </div>
          <div className="flex flex-col items-center md:items-start gap-3">
            <a href="mailto:tutor.sharifsaab@gmail.com" className="flex items-center gap-3 text-gray-300 hover:text-brand-orange transition-colors duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" /><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></svg>
              <span>tutor.sharifsaab@gmail.com</span>
            </a>
            <a href="tel:+96891260628" className="flex items-center gap-3 text-gray-300 hover:text-brand-orange transition-colors duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
              <span>+968 9126 0628</span>
            </a>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-10 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Sharif Saab's Academy. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
