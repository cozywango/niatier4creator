import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EtherealShadow } from '../components/ui/ethereal-shadow';

const Home: React.FC = () => {
    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    const stagger = {
        visible: { transition: { staggerChildren: 0.2 } }
    };

    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-6 bg-[#0a0a0a]">

                {/* Background Layer */}
                <EtherealShadow
                    color="#6366f1"
                    animation={{ scale: 100, speed: 90 }}
                    noise={{ opacity: 0.3, scale: 1.2 }}
                    sizing="fill"
                    className="absolute inset-0 opacity-60"
                />

                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={stagger}
                    className="relative z-10 max-w-5xl mx-auto text-center"
                >
                    <motion.h1 variants={fadeInUp} className="text-5xl md:text-8xl font-heading font-bold leading-[1.1] mb-8">
                        Building the Future, <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">One Line of Code at a Time.</span>
                    </motion.h1>

                    <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
                        I bridge the gap between complex technology and human stories. From Nairobi to Silicon Valley, I help brands, builders, and dreamers find their voice in the digital economy.
                    </motion.p>

                    <motion.div variants={fadeInUp} className="flex flex-col md:flex-row gap-6 justify-center">
                        <Link to="/contact">
                            <Button variant="primary" className="md:px-10 md:py-4 md:text-lg">Work With Me</Button>
                        </Link>
                        <Link to="/blog">
                            <Button variant="outline" className="md:px-10 md:py-4 md:text-lg">Read the Latest</Button>
                        </Link>
                    </motion.div>
                </motion.div>
            </section>

            {/* Social Proof */}
            <section className="py-12 border-y border-white/5 bg-background-soft">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <p className="text-sm font-mono text-gray-500 uppercase tracking-widest mb-8">As seen in</p>
                    <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                        {/* Text placeholders for Logos as requested */}
                        <span className="text-2xl font-bold font-serif">BBC</span>
                        <span className="text-2xl font-bold font-serif">TechCrunch</span>
                        <span className="text-2xl font-bold font-serif">Quartz</span>
                        <span className="text-2xl font-bold font-serif">Forbes Africa</span>
                        <span className="text-2xl font-bold font-serif">CNN</span>
                    </div>
                </div>
            </section>

            {/* The "Why" Section */}
            <section className="py-24 md:py-32 px-6">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8">Technology without culture is soulless.</h2>
                        <p className="text-lg text-gray-300 leading-relaxed mb-6">
                            We live in an era of algorithms, but connection is still human. I use my platform to demystify tech careers, advocate for open-source communities in Africa, and tell stories that shift the narrative of what a "tech bro" looks like.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                            <div>
                                <div className="text-4xl font-bold text-secondary mb-2">500K+</div>
                                <div className="text-sm text-gray-400 uppercase tracking-wider">Community Strong</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold text-secondary mb-2">45+</div>
                                <div className="text-sm text-gray-400 uppercase tracking-wider">Countries Visited</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold text-secondary mb-2">10M+</div>
                                <div className="text-sm text-gray-400 uppercase tracking-wider">Annual Reach</div>
                            </div>
                        </div>
                    </div>
                    <div className="relative h-[600px] rounded-2xl overflow-hidden glass-panel group">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                        <img
                            src="/NiaHome.png"
                            alt="Portrait of Nia speaking on stage"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    </div>
                </div>
            </section>

            {/* Newsletter Preview */}
            <section className="py-24 bg-background-soft">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <div className="inline-block px-4 py-2 rounded-full border border-secondary/30 text-secondary text-sm font-mono mb-8">
                        THE SOURCE CODE
                    </div>
                    <h2 className="text-4xl font-heading font-bold mb-6">Why "Hustle Culture" is Killing African Innovation.</h2>
                    <p className="text-xl text-gray-400 mb-10 leading-relaxed">
                        We need to stop glorifying burnout and start building sustainable systems. Here is the framework I used to scale without losing my mind...
                    </p>
                    <Link to="/blog/hustle-culture-article" className="inline-flex items-center gap-2 text-primary font-bold hover:underline">
                        Read the full story <ArrowRight size={20} />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
