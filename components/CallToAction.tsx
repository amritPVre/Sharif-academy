import React from 'react';

const CallToAction: React.FC = () => {
  return (
    <section className="bg-brand-navy">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
          <div className="md:col-span-3 text-center md:text-left">
            <div className="inline-block bg-white/10 text-white text-sm font-bold px-4 py-1 rounded-full mb-4">
              ACADEMIC COACHING
            </div>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              Sharif's Academy <span className="text-brand-orange">Always Ready</span> to <span className="text-brand-orange">Assist You</span>
            </h2>
          </div>
          <div className="md:col-span-2 text-center md:text-left">
            <p className="text-gray-300 mb-6 text-lg">
              Our coaching is here to guide every learner. Whether IGCSE, A-Levels, or beyond, we ensure success through personalized attention.
            </p>
            <a
              href="#schedule"
              className="inline-block bg-white text-brand-navy font-bold py-4 px-8 rounded-lg shadow-lg hover:bg-gray-200 transition-transform transform hover:scale-105 duration-300 text-lg"
            >
              Book a Demo Class &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;