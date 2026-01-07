import React from 'react';
import Button from '../components/Button';
import { ArrowUpRight } from 'lucide-react';
import { EtherealShadow } from '../components/ui/ethereal-shadow';

const Blog: React.FC = () => {
    const posts = [
        {
            title: "Stop Learning Frameworks, Start Building Products.",
            tag: "Tech Career",
            excerpt: "The tutorial hell is real. Here is why you need to build something ugly today.",
            date: "Oct 24, 2025"
        },
        {
            title: "A week in my life: Lagos Edition.",
            tag: "Travel Diary",
            excerpt: "From the chaos of Danfos to the serenity of art galleries. Lagos is a city of contrast.",
            date: "Sep 12, 2025"
        },
        {
            title: "How I negotiated a $20k brand deal (Script included).",
            tag: "Monetization",
            excerpt: "Knowing your worth is good. Knowing how to ask for it is better.",
            date: "Aug 05, 2025"
        }
    ];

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
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <div>
                        <h1 className="text-5xl md:text-8xl font-heading font-bold mb-4">The Source <br /><span className="text-secondary">Code.</span></h1>
                        <p className="text-xl text-gray-400">Unfiltered thoughts on tech, travel, and life design.</p>
                    </div>

                    <div className="w-full md:w-auto p-8 rounded-2xl bg-gradient-to-br from-primary/20 to-transparent border border-white/10">
                        <h3 className="text-xl font-bold mb-2">Join the Inner Circle.</h3>
                        <p className="text-sm text-gray-300 mb-4 max-w-xs">Algorithm-free updates sent to your inbox.</p>
                        <div className="flex gap-2">
                            <input type="email" placeholder="Email" className="bg-black/30 border border-white/10 rounded px-3 py-2 text-sm w-full outline-none focus:border-white/30" />
                            <Button className="py-2 px-4 text-xs">Subscribe</Button>
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post, i) => (
                        <article key={i} className="group cursor-pointer">
                            <div className="relative h-64 mb-6 overflow-hidden rounded-xl bg-gray-800">
                                <div className="absolute inset-0 bg-white/5 group-hover:bg-white/10 transition-colors" />
                                {/* Placeholder for Blog Image */}
                                <div className="flex items-center justify-center h-full text-gray-600 font-mono text-xs">
                                    [Article Image: {post.tag}]
                                </div>
                            </div>

                            <div className="flex items-center justify-between mb-4">
                                <span className="text-xs font-bold uppercase tracking-widest text-primary border border-primary/30 px-2 py-1 rounded">{post.tag}</span>
                                <span className="text-xs text-gray-500 font-mono">{post.date}</span>
                            </div>

                            <h3 className="text-2xl font-bold mb-4 leading-tight group-hover:text-secondary transition-colors">
                                {post.title}
                            </h3>

                            <p className="text-gray-400 mb-6 line-clamp-3">
                                {post.excerpt}
                            </p>

                            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider group-hover:gap-4 transition-all">
                                Read Article <ArrowUpRight size={16} />
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Blog;
