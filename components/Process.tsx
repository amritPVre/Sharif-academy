import React from 'react';

const ProcessStep: React.FC<{ icon: React.ReactNode; title: string; description: string; step: number }> = ({ icon, title, description, step }) => (
  <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center relative">
    <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-brand-orange text-white w-10 h-10 flex items-center justify-center rounded-full font-bold text-lg border-4 border-white">
        {step}
    </div>
    <div className="mt-8">
        <div className="inline-block text-brand-orange bg-brand-orange/10 p-4 rounded-xl mb-4">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-brand-navy mb-2">{title}</h3>
        <p className="text-brand-dark-gray/80">{description}</p>
    </div>
  </div>
);

const Process: React.FC = () => {
  const steps = [
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>,
      title: 'Free Consultation',
      description: 'We start with a chat to understand the student\'s needs, goals, and learning style.',
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>,
      title: 'Personalized Plan',
      description: 'A custom study roadmap is created, focusing on core strengths and areas for improvement.',
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>,
      title: 'Join Classes',
      description: 'Engage in live, interactive sessions. All classes are recorded for future revision.',
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
      title: 'Track Progress',
      description: 'Regular assessments and detailed feedback reports to measure and guide growth.',
    },
  ];

  return (
    <section id="process" className="py-20 bg-brand-off-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-brand-navy mb-4">Guiding You Every Step of the Way</h2>
          <p className="text-lg text-brand-dark-gray/80 max-w-2xl mx-auto">Every top grade starts with a personalized plan. Here’s how we take your child there.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {steps.map((step, index) => (
            <ProcessStep key={step.title} {...step} step={index + 1} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
