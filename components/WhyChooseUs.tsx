import React from 'react';

const ComparisonRow: React.FC<{ aspect: string; academy: string; independent: string; }> = ({ aspect, academy, independent }) => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-4 border-b border-gray-200 items-center">
        <div className="font-bold text-brand-navy text-center md:text-left">{aspect}</div>
        <div className="flex items-start text-center">
            <svg className="w-6 h-6 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <span className="text-brand-dark-gray">{academy}</span>
        </div>
        <div className="flex items-start text-center">
             <svg className="w-6 h-6 text-red-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <span className="text-brand-dark-gray">{independent}</span>
        </div>
    </div>
);


const WhyChooseUs: React.FC = () => {
    const comparisonData = [
        { aspect: 'Accountability & Monitoring', academy: 'Structured progress tracking and regular parent feedback sessions.', independent: 'No review system or structured accountability.' },
        { aspect: 'Commitment Until Exam', academy: 'Dedicated support throughout the entire academic year.', independent: 'Tutor may leave mid-course for better opportunities.' },
        { aspect: 'Student-Tutor Matching', academy: 'Matched based on student\'s learning style and academic needs.', independent: 'Based only on availability or general experience.' },
        { aspect: 'Feedback System', academy: 'Monthly progress reports and proactive improvement plans.', independent: 'No structured feedback or parent involvement.' },
        { aspect: 'Curriculum Expertise', academy: 'Specialized in IGCSE & A-Level curriculum with updated resources.', independent: 'May rely on outdated methods or general knowledge.' },
    ];

  return (
    <section id="why-us" className="py-20 bg-brand-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-brand-navy mb-4">Why Our Online Tutoring Outshines Home Tutoring</h2>
          <p className="text-lg text-brand-dark-gray/80 max-w-3xl mx-auto">Finding an expert home tutor is harder than you think. Here's why our online academy is the smarter choice.</p>
        </div>

        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg border border-gray-100 p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-4 border-b-2 border-gray-300 font-bold text-lg">
                <div className="text-center md:text-left">Aspect</div>
                <div className="bg-green-500/10 text-green-800 p-3 rounded-lg text-center">Sharif Saab's Academy</div>
                <div className="bg-red-500/10 text-red-800 p-3 rounded-lg text-center">Independent Tutor</div>
            </div>
            {comparisonData.map(item => <ComparisonRow key={item.aspect} {...item} />)}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
