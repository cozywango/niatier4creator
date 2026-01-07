import React from 'react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';
import { EtherealShadow } from '../components/ui/ethereal-shadow';

const Contact: React.FC = () => {
    return (
        <div className="pt-10 relative overflow-hidden">
            <EtherealShadow
                color="#4a4a4a"
                animation={{ scale: 100, speed: 120 }}
                noise={{ opacity: 0.2, scale: 1.5 }}
                sizing="fill"
                className="absolute inset-0 opacity-40 top-0 left-0 h-[80vh] w-full"
            />
            <section className="max-w-4xl mx-auto px-6 py-20">
                <h1 className="text-5xl md:text-7xl font-heading font-bold mb-8 text-center">Let's Connect.</h1>

                <div className="bg-secondary/10 border border-secondary/20 rounded-xl p-6 mb-12 flex flex-col items-center text-center">
                    <p className="text-secondary font-medium mb-2">Before you send...</p>
                    <p className="text-sm text-gray-300 max-w-lg">
                        "Due to the volume of messages I receive, I cannot answer specific tech support questions or 'pick my brain' requests over email. Please join my Discord community for peer support."
                    </p>
                </div>

                <form className="glass-panel p-8 md:p-12 rounded-3xl space-y-8">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                            <label className="text-sm font-bold uppercase tracking-widest text-gray-400">Name</label>
                            <input type="text" className="w-full bg-background border-b border-white/10 py-4 text-lg focus:outline-none focus:border-primary transition-colors font-light" placeholder="Jane Doe" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold uppercase tracking-widest text-gray-400">Email</label>
                            <input type="email" className="w-full bg-background border-b border-white/10 py-4 text-lg focus:outline-none focus:border-primary transition-colors font-light" placeholder="jane@example.com" />
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                            <label className="text-sm font-bold uppercase tracking-widest text-gray-400">Topic</label>
                            <select className="w-full bg-background border-b border-white/10 py-4 text-lg focus:outline-none focus:border-primary transition-colors font-light text-white">
                                <option>Speaking Inquiry</option>
                                <option>Brand Partnership</option>
                                <option>Press/Media</option>
                                <option>General</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold uppercase tracking-widest text-gray-400">Budget Range</label>
                            <select className="w-full bg-background border-b border-white/10 py-4 text-lg focus:outline-none focus:border-primary transition-colors font-light text-white">
                                <option>&lt; $5k</option>
                                <option>$5k - $10k</option>
                                <option>$10k+</option>
                                <option>Non-profit</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold uppercase tracking-widest text-gray-400">Message</label>
                        <textarea rows={4} className="w-full bg-background border-b border-white/10 py-4 text-lg focus:outline-none focus:border-primary transition-colors font-light resize-none" placeholder="Tell me about your project..."></textarea>
                    </div>

                    <div className="pt-4">
                        <Button fullWidth className="py-5 text-lg">Send Request</Button>
                    </div>
                </form>

                <div className="mt-12 text-center">
                    <p className="text-gray-500 text-sm">Prefer direct email?</p>
                    <a href="mailto:management@nia-digital.com" className="text-lg font-bold hover:text-white transition-colors">management@nia-digital.com</a>
                </div>
            </section>
        </div>
    );
};

export default Contact;
