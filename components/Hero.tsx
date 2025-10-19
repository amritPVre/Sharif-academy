import React from 'react';
import { motion } from 'framer-motion';

const Stars: React.FC = () => (
    <div className="absolute top-0 left-0 w-full h-full z-0">
        {/* Static stars */}
        <div className="absolute w-1 h-1 bg-white rounded-full top-[10%] left-[10%] animate-[twinkle_5s_infinite_ease-in-out]"></div>
        <div className="absolute w-[2px] h-[2px] bg-white rounded-full top-[20%] left-[80%] animate-[twinkle_3s_infinite_ease-in-out_0.5s]"></div>
        <div className="absolute w-1 h-1 bg-white rounded-full top-[50%] left-[50%] animate-[twinkle_4s_infinite_ease-in-out]"></div>
        <div className="absolute w-[2px] h-[2px] bg-white rounded-full top-[80%] left-[25%] animate-[twinkle_3.5s_infinite_ease-in-out_1s]"></div>
        <div className="absolute w-1 h-1 bg-white rounded-full top-[90%] left-[90%] animate-[twinkle_4.5s_infinite_ease-in-out]"></div>
        <div className="absolute w-[2px] h-[2px] bg-white rounded-full top-[40%] left-[5%] animate-[twinkle_3s_infinite_ease-in-out_0.2s]"></div>

        {/* Rockets */}
        <div className="absolute top-1/2 left-0 w-1 h-1 bg-brand-orange rounded-full shadow-[0_0_10px_2px_#faa41a] animate-[launch_10s_linear_infinite_2s]"></div>
        <div className="absolute top-1/4 left-0 w-1 h-1 bg-brand-orange rounded-full shadow-[0_0_12px_2px_#faa41a] animate-[launch_15s_linear_infinite_5s]"></div>
        <div className="absolute top-2/3 left-0 w-[2px] h-[2px] bg-white rounded-full shadow-[0_0_8px_1px_#ffffff] animate-[launch_12s_linear_infinite_8s]"></div>
        
        <style>{`
            @keyframes twinkle {
                0%, 100% { opacity: 0.5; transform: scale(0.8); }
                50% { opacity: 1; transform: scale(1.2); }
            }
            @keyframes launch {
                0% { transform: translate(-100px, 50px) scale(0.5); opacity: 0; }
                10% { opacity: 1; }
                90% { opacity: 1; }
                100% { transform: translate(100vw, -100px) scale(1.5); opacity: 0; }
            }
        `}</style>
    </div>
);


const SocialProof: React.FC = () => {
    const proofs = [
        { rating: '4.9/5', source: 'Google Reviews', stars: 5 },
        { rating: '100%', source: 'Student Success Rate', stars: 5 },
        { rating: 'Top Tutor', source: 'IGCSE & A-Level', stars: 5 },
    ];

    const Star: React.FC<{ filled: boolean }> = ({ filled }) => (
        <svg className={`w-4 h-4 ${filled ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.956a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.446a1 1 0 00-.364 1.118l1.287 3.956c.3.921-.755 1.688-1.539 1.118l-3.368-2.446a1 1 0 00-1.175 0l-3.368 2.446c-.784.57-1.838-.197-1.539-1.118l1.287-3.956a1 1 0 00-.364-1.118L2.24 9.383c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69L9.049 2.927z" />
        </svg>
    );

    return (
        <div className="mt-12">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
                {proofs.map((proof, index) => (
                    <div key={index} className="p-4 bg-white/10 backdrop-blur-sm rounded-lg shadow-lg border border-white/20">
                        <div className="flex justify-center mb-1">
                            {[...Array(5)].map((_, i) => <Star key={i} filled={i < proof.stars} />)}
                        </div>
                        <p className="font-bold text-lg text-white">{proof.rating}</p>
                        <p className="text-sm text-gray-300">{proof.source}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

const Hero: React.FC = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
    };

    return (
        <section id="hero" className="bg-brand-navy text-white py-20 md:py-32 relative overflow-hidden">
            <Stars />
            <div className="container mx-auto px-6 text-center relative z-10">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.div variants={itemVariants} className="inline-block bg-brand-orange/10 text-brand-orange text-sm font-bold px-4 py-1 rounded-full mb-4">
                        YOUR PATH TO ACADEMIC EXCELLENCE
                    </motion.div>
                    <motion.h1 
                        className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight"
                        variants={itemVariants}
                    >
                        Personalized Tutoring for <br />
                        <span className="text-brand-orange">IGCSE & A-Level</span> Success
                    </motion.h1>
                    <motion.p 
                        className="mt-6 text-lg sm:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto"
                        variants={itemVariants}
                    >
                        Unlock your full potential in Physics and Math with expert one-on-one guidance, engaging group sessions, and proven exam strategies.
                    </motion.p>
                    <motion.div 
                        className="mt-10"
                        variants={itemVariants}
                    >
                        <a
                            href="#schedule"
                            className="inline-block bg-brand-orange text-white font-bold py-4 px-10 rounded-lg shadow-[0_0_20px_rgba(250,164,26,0.5)] hover:bg-opacity-90 transition-transform transform hover:scale-105 duration-300 text-lg"
                        >
                            Book a Free Consultation
                        </a>
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <SocialProof />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;