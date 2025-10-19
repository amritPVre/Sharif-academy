import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhyChooseUs from './components/WhyChooseUs';
import Services from './components/Services';
import StudyAids from './components/StudyAids';
import Process from './components/Process';
import Scheduling from './components/Scheduling';
import Footer from './components/Footer';
import Testimonials from './components/Testimonials';
import GlobalReach from './components/GlobalReach';
import CallToAction from './components/CallToAction';

const App: React.FC = () => {
  return (
    <div className="bg-brand-white text-brand-dark-gray font-sans">
      <Header />
      <main>
        <Hero />
        <Services />
        <GlobalReach />
        <WhyChooseUs />
        <CallToAction />
        <Process />
        <StudyAids />
        <Testimonials />
        <Scheduling />
      </main>
      <Footer />
    </div>
  );
};

export default App;