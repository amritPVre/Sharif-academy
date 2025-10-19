import React from 'react';

const Star: React.FC<{ filled: boolean }> = ({ filled }) => (
    <svg className={`w-5 h-5 ${filled ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.956a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.446a1 1 0 00-.364 1.118l1.287 3.956c.3.921-.755 1.688-1.539 1.118l-3.368-2.446a1 1 0 00-1.175 0l-3.368 2.446c-.784.57-1.838-.197-1.539-1.118l1.287-3.956a1 1 0 00-.364-1.118L2.24 9.383c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69L9.049 2.927z" />
    </svg>
);

const TestimonialCard: React.FC<{ name: string; course: string; quote: string; stars: number }> = ({ name, course, quote, stars }) => (
    <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 h-full flex flex-col">
        <div className="flex mb-2">
            {[...Array(5)].map((_, i) => <Star key={i} filled={i < stars} />)}
        </div>
        <p className="text-brand-dark-gray/80 italic flex-grow">"{quote}"</p>
        <div className="mt-4">
            <p className="font-bold text-brand-navy">{name}</p>
            <p className="text-sm text-gray-500">{course}</p>
        </div>
    </div>
);

const Testimonials: React.FC = () => {
    const testimonials = [
        {
            name: 'Ali Khan',
            course: 'A-Level Physics Student',
            quote: 'The concepts were explained so clearly! My grades improved significantly after just a few sessions. Highly recommended!',
            stars: 5,
        },
        {
            name: 'Fatima Ahmed',
            course: 'IGCSE Math Student',
            quote: 'I used to struggle with algebra, but the patient and personalized approach made all the difference. I finally feel confident in math.',
            stars: 5,
        },
        {
            name: 'Yusuf Ibrahim',
            course: 'A-Level Physics & Math',
            quote: 'The crash course for exam revision was a lifesaver. We covered all the key topics and worked through so many past papers.',
            stars: 5,
        },
    ];

    return (
        <section id="testimonials" className="py-20 bg-brand-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-extrabold text-brand-navy mb-4">Your Success Story Could Be Next!</h2>
                    <p className="text-lg text-brand-dark-gray/80 max-w-2xl mx-auto">Join the growing community of students who trust our academy for real progress.</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial) => (
                        <TestimonialCard key={testimonial.name} {...testimonial} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
