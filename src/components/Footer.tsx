import React from 'react';
import { Linkedin, Youtube, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-background-soft border-t border-white/5 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                    <div>
                        <h2 className="text-4xl font-heading font-bold mb-6">NIA<span className="text-secondary">.</span></h2>
                        <p className="text-gray-400 max-w-sm">
                            Empowering the next generation of digital builders. bridging the gap between complex tech and human stories.
                        </p>
                    </div>

                    <div className="flex flex-col items-start md:items-end">
                        <h3 className="text-lg font-bold mb-4">Join the Inner Circle</h3>
                        <form className="flex w-full md:w-auto gap-2">
                            <input
                                type="email"
                                placeholder="Your best email address"
                                className="bg-white/5 border border-white/10 rounded-full px-4 py-3 text-sm text-white focus:outline-none focus:border-primary w-full md:w-64"
                            />
                            <button className="bg-primary hover:bg-indigo-600 text-white px-6 py-3 rounded-full text-sm font-bold transition-colors">
                                Subscribe
                            </button>
                        </form>
                        <p className="text-xs text-gray-500 mt-4">
                            No spam, just signal. Unsubscribe at any time.
                        </p>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex gap-6">
                        <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter size={20} /></a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors"><Youtube size={20} /></a>
                    </div>

                    <div className="flex gap-6 text-xs text-gray-500 font-mono">
                        <span>© 2026 Nia Digital.</span>
                        <a href="#" className="hover:text-white">Terms</a>
                        <a href="#" className="hover:text-white">Privacy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
