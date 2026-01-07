import React from 'react';
import Button from '../components/Button';
import { Mic, Briefcase, TrendingUp } from 'lucide-react';
import { EtherealShadow } from '../components/ui/ethereal-shadow';

const Services: React.FC = () => {
    return (
        <div className="pt-10 relative overflow-hidden">
            <EtherealShadow
                color="#4a4a4a"
                animation={{ scale: 100, speed: 120 }}
                noise={{ opacity: 0.2, scale: 1.5 }}
                sizing="fill"
                className="absolute inset-0 opacity-40 top-0 left-0 h-[80vh] w-full"
            />
            <section className="max-w-7xl mx-auto px-6 py-20">
                <h1 className="text-5xl md:text-7xl font-heading font-bold mb-20 text-center">Partner With Nia.</h1>

                <div className="grid gap-12">
                    {/* Service 1 */}
                    <div className="glass-panel p-10 md:p-16 rounded-3xl flex flex-col md:flex-row gap-12 items-start">
                        <div className="p-6 bg-primary/20 rounded-2xl text-primary">
                            <Mic size={48} />
                        </div>
                        <div className="flex-1">
                            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">The Voice on the Stage.</h2>
                            <h3 className="text-xl text-secondary font-mono mb-6 uppercase tracking-wider">Keynote Speaking</h3>
                            <p className="text-lg text-gray-300 mb-8 max-w-2xl">
                                I don't do fluff. I deliver actionable insights on the future of work, the African tech renaissance, and personal branding for introverts.
                            </p>

                            <div className="bg-background/50 p-6 rounded-xl mb-8">
                                <h4 className="font-bold mb-4 text-white uppercase tracking-wider text-sm">Key Topics</h4>
                                <ul className="space-y-2 text-gray-400">
                                    <li>1. <span className="text-white font-medium">The Digital Nomad’s Playbook:</span> navigating a borderless career.</li>
                                    <li>2. <span className="text-white font-medium">AI for Creatives:</span> How to use tools without losing your soul.</li>
                                    <li>3. <span className="text-white font-medium">Building Community:</span> From followers to fanatics.</li>
                                </ul>
                            </div>

                            <Button>Inquire for Rates</Button>
                        </div>
                    </div>

                    {/* Service 2 */}
                    <div className="glass-panel p-10 md:p-16 rounded-3xl flex flex-col md:flex-row gap-12 items-start">
                        <div className="p-6 bg-secondary/20 rounded-2xl text-secondary">
                            <Briefcase size={48} />
                        </div>
                        <div className="flex-1">
                            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Campaigns, Not Just Posts.</h2>
                            <h3 className="text-xl text-secondary font-mono mb-6 uppercase tracking-wider">Brand Partnerships</h3>
                            <p className="text-lg text-gray-300 mb-8 max-w-2xl">
                                I prioritize long-term ambassadorships over one-off posts. My audience trusts me because I say "no" to 90% of offers. When I say "yes," they listen.
                            </p>
                            <p className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-8">
                                Ideal Partners: Fintech, EdTech, Travel, and SaaS platforms.
                            </p>
                            <Button variant="outline">Request Media Kit</Button>
                        </div>
                    </div>

                    {/* Service 3 */}
                    <div className="glass-panel p-10 md:p-16 rounded-3xl flex flex-col md:flex-row gap-12 items-start opacity-75">
                        <div className="p-6 bg-white/10 rounded-2xl text-white">
                            <TrendingUp size={48} />
                        </div>
                        <div className="flex-1">
                            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">The Boardroom Advisor.</h2>
                            <h3 className="text-xl text-secondary font-mono mb-6 uppercase tracking-wider">Strategy Consulting</h3>
                            <p className="text-lg text-gray-300 mb-6 max-w-2xl">
                                For startups and established brands looking to refine their developer relations (DevRel) or go-to-market strategy in emerging markets.
                            </p>
                            <div className="inline-block bg-secondary text-black text-xs font-bold px-3 py-1 rounded uppercase tracking-widest">
                                Limited Availability (Quarterly Retainers Only)
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
