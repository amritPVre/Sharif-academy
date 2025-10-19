import React from 'react';

const ServiceCard: React.FC<{ icon: React.ReactNode; title: string; description: string; features: string[] }> = ({ icon, title, description, features }) => (
  <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 flex flex-col h-full transform hover:-translate-y-2 transition-transform duration-300">
    <div className="flex-shrink-0">
      <div className="inline-block text-brand-orange bg-brand-orange/10 p-4 rounded-xl mb-5">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-brand-navy mb-3">{title}</h3>
      <p className="text-brand-dark-gray/80 mb-4">{description}</p>
    </div>
    <div className="flex-grow">
      <ul className="space-y-2 text-left">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-brand-dark-gray">{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const Services: React.FC = () => {
  const services = [
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>,
      title: '1-1 Tutoring',
      description: 'Personalized sessions for maximum focus and tailored learning.',
      features: ['Fully customized lesson plans', 'Flexible scheduling', 'Targeted help on weak areas', 'Undivided attention']
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
      title: 'Small Groups (Max 4)',
      description: 'Collaborative and interactive learning with peers.',
      features: ['Cost-effective solution', 'Encourages peer discussion', 'Learn from others’ questions', 'Still highly focused']
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
      title: 'Crash Course & Exam Revision',
      description: 'Intensive preparation for upcoming exams.',
      features: ['Focus on key exam topics', 'Past paper practice', 'Time management strategies', 'Boosts confidence before exams']
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
      title: 'Past Paper Masterclass',
      description: 'Master exam patterns by solving and analyzing past papers.',
      features: ['In-depth paper analysis', 'Time management techniques', 'Learn from common mistakes', 'Expert-led walkthroughs']
    },
  ];

  return (
    <section id="services" className="py-20 bg-brand-off-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-brand-navy mb-4">Courses Offered</h2>
          <p className="text-lg text-brand-dark-gray/80 max-w-2xl mx-auto">From foundational clarity to exam success, our approach ensures measurable progress for every student.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;