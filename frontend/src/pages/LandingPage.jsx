import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Search, BarChart3, ShieldCheck } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="min-h-screen flex flex-col font-sans">
            {/* Navigation */}
            <nav className="border-b-2 border-black bg-white sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-xl font-mono font-bold tracking-tight uppercase bg-black text-white px-2 py-1">ResumeLab</span>
                    </div>
                    <div>
                        <Link to="/analyzer" className="retro-btn px-6 py-2 font-bold text-sm">
                            LAUNCH_V1.0
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-6">
                <div className="max-w-5xl mx-auto text-center space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="space-y-6"
                    >
                        <div className="inline-block border-2 border-black bg-white px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider shadow-[4px_4px_0px_0px_black]">
                            System Status: Online
                        </div>

                        <h1 className="text-5xl md:text-8xl font-black leading-none tracking-tighter uppercase relative">
                            Beat The <span className="text-white bg-black px-2">Machine</span>
                        </h1>

                        <p className="text-xl font-mono text-gray-600 max-w-2xl mx-auto border-l-4 border-black pl-6 text-left">
              > Analyzing resume keywords...<br />
              > Converting to plain text...<br />
              > Optimizing for human + ATS readability.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex flex-col sm:flex-row gap-6 justify-center pt-8"
                    >
                        <Link to="/analyzer" className="retro-btn px-8 py-4 font-bold text-lg flex items-center gap-3">
                            UPLOAD RESUME
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Feature Grid */}
            <section className="py-24 px-6 relative" id="features">
                <div className="max-w-7xl mx-auto space-y-16">
                    <div className="flex flex-col md:flex-row justify-between items-end border-b-2 border-black pb-8">
                        <h2 className="text-4xl md:text-6xl font-black uppercase">Capabilities</h2>
                        <p className="font-mono text-sm max-w-md text-right mt-4 md:mt-0">
                    // Version 1.0 includes comprehensive parsing and heuristic analysis engines.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<Search className="w-6 h-6" />}
                            title="ATS Simulation"
                            desc="We strip your beautiful PDF into raw, ugly text—just like the hiring software does. See what's missing."
                        />
                        <FeatureCard
                            icon={<ShieldCheck className="w-6 h-6" />}
                            title="Match Scoring"
                            desc="Quantitative analysis of keyword frequency, skill clusters, and experience gaps."
                        />
                        <FeatureCard
                            icon={<BarChart3 className="w-6 h-6" />}
                            title="A/B Testing"
                            desc="Upload two versions. See which one mathematically wins against the Job Description."
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc }) => (
    <div className="retro-card p-8 group hover:-translate-y-2 transition-transform duration-300">
        <div className="w-12 h-12 border-2 border-black bg-black text-white flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]">
            {icon}
        </div>
        <h3 className="text-2xl font-bold mb-4 font-mono uppercase">{title}</h3>
        <p className="text-gray-600 font-mono text-sm leading-relaxed border-t-2 border-black/10 pt-4">
            {desc}
        </p>
    </div>
);

export default LandingPage;
