import React from 'react';

const Scheduling: React.FC = () => {
  const phoneNumber = '96891260628';
  const message = "Hello! I'd like to inquire about a tutoring session.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <section id="schedule" className="py-24 bg-brand-off-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold text-brand-navy mb-4">Ready to Ace Your IGCSE & A-Levels?</h2>
        <p className="text-lg text-brand-dark-gray/80 max-w-2xl mx-auto mb-10">
          Don't wait until it's too late. Take the first step towards achieving your academic goals today.
        </p>
        <a 
          href={whatsappUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-brand-orange text-white font-bold py-4 px-10 rounded-lg shadow-lg hover:bg-opacity-90 transition-transform transform hover:scale-105 duration-300 text-xl"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM8.707 14.293a1 1 0 01-1.414-1.414L8.586 11.5H7a1 1 0 110-2h1.586l-1.293-1.293a1 1 0 011.414-1.414l3 3a1 1 0 010 1.414l-3 3z" />
          </svg>
          Book Your FREE Demo Class Now
        </a>
      </div>
    </section>
  );
};

export default Scheduling;
