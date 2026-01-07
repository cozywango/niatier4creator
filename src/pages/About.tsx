import React from 'react';

import { EtherealShadow } from '../components/ui/ethereal-shadow';

const About: React.FC = () => {
    return (
        <div className="pt-10 relative overflow-hidden">
            <EtherealShadow
                color="#4a4a4a"
                animation={{ scale: 100, speed: 120 }}
                noise={{ opacity: 0.2, scale: 1.5 }}
                sizing="fill"
                className="absolute inset-0 opacity-40 top-0 left-0 h-[80vh] w-full"
            />
            {/* Header */}
            <section className="max-w-4xl mx-auto px-6 py-20 text-center">
                <h1 className="text-5xl md:text-7xl font-heading font-bold mb-8">It started with a broken laptop in Nairobi.</h1>
            </section>

            {/* Content */}
            <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12 pb-24">
                {/* Text Column */}
                <div className="md:col-span-7 space-y-8 text-lg md:text-xl text-gray-300 font-light leading-loose">
                    <p>
                        I was 19, broke, and curious. I didn't have a degree in computer science; I had a relentless need to know how things worked. Fixing that laptop taught me my first lesson in tech: everything is figure-out-able.
                    </p>
                    <p>
                        Ten years later, I’ve led product teams for global giants, spoken on stages from Lisbon to Lagos, and built a community of half a million people. But I’m not just a creator. I’m a strategist. I believe that the next billion users won't just come online—they will define the new internet.
                    </p>
                    <p>
                        Today, I operate as a bridge. I translate "developer speak" for the boardroom, and I bring the boardroom’s resources to the builders on the ground.
                    </p>

                    <div className="pt-12">
                        <blockquote className="border-l-4 border-secondary pl-8 py-4 my-8">
                            <p className="text-2xl md:text-3xl font-heading font-bold text-white italic">
                                "If you aren't writing your own story, you're just a character in someone else's code."
                            </p>
                        </blockquote>
                    </div>
                </div>

                {/* Image Column */}
                <div className="md:col-span-5">
                    <div className="sticky top-32 h-[600px] w-full bg-gray-800 rounded-xl overflow-hidden glass-panel flex items-center justify-center p-0">
                        <img
                            src="/NiaAbout.png"
                            alt="Candid shot of Nia"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
