import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

// Component to reveal text based on scroll position
const ScrollRevealText: React.FC<{ children: string; className?: string }> = ({ children, className }) => {
    const elementRef = useRef<HTMLHeadingElement>(null);
    const { scrollYProgress } = useScroll({
        target: elementRef,
        offset: ["start 0.9", "start 0.5"] // Start revealing when top of element hits 90% of viewport, finish at 50%
    });

    const words = children.split(" ");

    return (
        <h2 ref={elementRef} className={`flex flex-wrap justify-center gap-[0.25em] ${className}`}>
            {words.map((word, i) => {
                const start = i / words.length;
                const end = start + (1 / words.length);
                return (
                    <ScrollRevealWord key={i} progress={scrollYProgress} range={[start, end]}>
                        {word}
                    </ScrollRevealWord>
                );
            })}
        </h2>
    );
};

const ScrollRevealWord: React.FC<{ children: string; progress: MotionValue<number>; range: [number, number] }> = ({ children, progress, range }) => {
    const opacity = useTransform(progress, range, [0.1, 1]);
    return (
        <span className="relative">
            <span className="absolute opacity-10">{children}</span>
            <motion.span style={{ opacity }}>{children}</motion.span>
        </span>
    );
}


export const OverviewSection: React.FC = () => {
    return (
        <section className="relative z-10 py-24 md:py-32 bg-transparent border-t border-neutral-900/50">
            <div className="max-w-5xl mx-auto px-6">
                <div className="text-center space-y-12">
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        whileInView={{ opacity: 1, height: 64 }}
                        viewport={{ once: true }}
                        className="flex justify-center"
                    >
                        <div className="w-px bg-gradient-to-b from-white to-transparent opacity-50"></div>
                    </motion.div>

                    <ScrollRevealText className="text-3xl md:text-5xl font-display font-medium leading-[1.1] tracking-tight max-w-4xl mx-auto text-white">
                        Attendance gives you a complete overview of your digital presence - from user engagement and conversion rates to site performance and AI-driven insights.
                    </ScrollRevealText>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="text-xl md:text-2xl text-neutral-500 max-w-3xl mx-auto font-light leading-relaxed"
                    >
                        Every metric updates automatically, so you always stay ahead of what's happening. Our systems work silently in the background, refining your user experience without a single line of manual code.
                    </motion.p>

                    <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { label: "Active Nodes", value: "2,481" },
                            { label: "AI Accuracy", value: "99.9%" },
                            { label: "Latency", value: "<12ms" },
                            { label: "Uptime", value: "100%" }
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 + 0.5, duration: 0.5 }}
                                className="text-center space-y-1"
                            >
                                <p className="text-sm text-neutral-600 uppercase tracking-widest">{stat.label}</p>
                                <p className="text-2xl font-display text-white">{stat.value}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
