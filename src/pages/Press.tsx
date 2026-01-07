import React from 'react';
import { Download } from 'lucide-react';
import Button from '../components/Button';
import { EtherealShadow } from '../components/ui/ethereal-shadow';

const Press: React.FC = () => {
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
                <h1 className="text-5xl md:text-7xl font-heading font-bold mb-4">Media Kit.</h1>
                <p className="text-xl text-gray-400 mb-20">Assets, bio, and recent features.</p>

                {/* Short Bio */}
                <div className="mb-20">
                    <h2 className="text-2xl font-bold mb-6 border-b border-white/10 pb-4">Short Bio (For Event Organizers)</h2>
                    <div className="glass-panel p-8 rounded-xl bg-background-soft">
                        <p className="text-lg text-gray-300 leading-relaxed font-light">
                            "Nia is an award-winning digital strategist and content creator recognized by Forbes Africa and TechCrunch. With a community of over 500,000 across platforms, she explores the intersection of lifestyle, technology, and travel. She has consulted for Google, Microsoft, and Airbnb, helping them connect with the next generation of digital natives."
                        </p>
                        <div className="mt-6 flex justify-end">
                            <button className="text-sm text-primary uppercase font-bold tracking-wider hover:text-white transition-colors">Copy to Clipboard</button>
                        </div>
                    </div>
                </div>

                {/* Assets */}
                <div className="mb-20">
                    <h2 className="text-2xl font-bold mb-8 border-b border-white/10 pb-4">Brand Assets</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="border border-white/10 rounded-xl p-8 flex flex-col items-center justify-center hover:bg-white/5 transition-colors cursor-pointer group">
                            <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mb-6 overflow-hidden group-hover:scale-110 transition-transform">
                                <img src="/NiaMediaStudio.png" alt="Headshot Studio" className="w-full h-full object-cover" />
                            </div>
                            <span className="font-bold">High-Res Headshot</span>
                            <span className="text-xs text-gray-500 mt-2">(Studio)</span>
                        </div>

                        <div className="border border-white/10 rounded-xl p-8 flex flex-col items-center justify-center hover:bg-white/5 transition-colors cursor-pointer group">
                            <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mb-6 overflow-hidden group-hover:scale-110 transition-transform">
                                <img src="/NiaMediaPress.png" alt="Headshot Speaking" className="w-full h-full object-cover" />
                            </div>
                            <span className="font-bold">High-Res Headshot</span>
                            <span className="text-xs text-gray-500 mt-2">(Speaking/Action)</span>
                        </div>

                        <div className="border border-white/10 rounded-xl p-8 flex flex-col items-center justify-center hover:bg-white/5 transition-colors cursor-pointer group border-secondary/30 bg-secondary/5">
                            <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <Download className="text-secondary" />
                            </div>
                            <span className="font-bold text-secondary">Full Media Kit</span>
                            <span className="text-xs text-secondary/70 mt-2">(PDF)</span>
                        </div>
                    </div>
                </div>

                {/* Recent Press */}
                <div>
                    <h2 className="text-2xl font-bold mb-8 border-b border-white/10 pb-4">Recent Press</h2>
                    <div className="space-y-6">
                        {[
                            { outlet: "Quartz", title: "How Nia is redefining the Digital Nomad lifestyle", link: "#" },
                            { outlet: "Forbes", title: "Top 30 Under 30 in Tech", link: "#" },
                            { outlet: "Podcast Interview", title: "The Future of Creator Economy", link: "#" }
                        ].map((item, i) => (
                            <a key={i} href={item.link} className="block group">
                                <div className="flex flex-col md:flex-row md:items-center justify-between py-6 border-b border-white/5 hover:border-white/20 transition-colors">
                                    <h3 className="text-xl md:text-3xl font-heading font-medium text-gray-300 group-hover:text-white transition-colors">{item.title}</h3>
                                    <span className="text-sm font-mono text-gray-500 mt-2 md:mt-0 uppercase tracking-widest">{item.outlet}</span>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Press;
