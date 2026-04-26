
import { motion } from 'framer-motion';
import {
    Atom,
    Database,
    Cloud,
    Box,
    Zap,
    Code,
    type LucideIcon
} from 'lucide-react';

type OrbitItem = {
    icon: LucideIcon;
    label: string;
    color: string;
}

// Simplified Orbit Implementation
const OrbitRing = ({ radius, duration, reverse = false, items }: { radius: number, duration: number, reverse?: boolean, items: OrbitItem[] }) => {
    return (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-500/10"
            style={{ width: radius * 2, height: radius * 2 }}>
            <motion.div
                className="w-full h-full relative"
                animate={{ rotate: reverse ? -360 : 360 }}
                transition={{ duration, repeat: Infinity, ease: "linear" }}
            >
                {items.map((item, idx) => {
                    const angle = (360 / items.length) * idx;
                    const rad = (angle * Math.PI) / 180;
                    const x = radius * Math.cos(rad);
                    const y = radius * Math.sin(rad);

                    return (
                        <motion.div
                            key={idx}
                            className={`absolute flex flex-col items-center justify-center p-2 rounded-xl bg-[#0a0a0a]/80 backdrop-blur-md border border-${item.color.split('-')[1] || 'emerald'}-500/30 shadow-lg`}
                            style={{
                                left: '50%',
                                top: '50%',
                                x: x - 24, // -24 is half width approx
                                y: y - 24
                            }}
                            // Counter rotate to keep upright
                            animate={{ rotate: reverse ? 360 : -360 }}
                            transition={{ duration, repeat: Infinity, ease: "linear" }}
                        >
                            <item.icon className={item.color} size={24} />
                            <span className="text-[10px] font-bold text-gray-300 mt-1">{item.label}</span>
                        </motion.div>
                    )
                })}
            </motion.div>
        </div>
    )
}

export default function TechOrbit() {
    const innerItems = [
        { icon: Atom, label: "React", color: "text-blue-400" },
        { icon: Zap, label: "Next.js", color: "text-white" },
        { icon: Cloud, label: "AWS", color: "text-orange-400" },
        { icon: Code, label: "Laravel", color: "text-blue-500" },
    ];

    const outerItems = [
        { icon: Database, label: "Pg SQL", color: "text-blue-300" },
        { icon: Box, label: "Docker", color: "text-blue-500" },
        { icon: Code, label: "TS / JS", color: "text-blue-500" },
        { icon: Code, label: "Python", color: "text-yellow-300" },
        { icon: Zap, label: "FastApi", color: "text-purple-500" },
        
    ];

    return (
        <div className="relative w-full h-[400px] md:h-[500px] flex items-center justify-center perspective-1000">

            {/* Center - Developer */}
            <motion.div
                className="relative z-20 w-32 h-32 rounded-full bg-gradient-to-br from-emerald-600 to-forest-800 flex items-center justify-center shadow-2xl shadow-emerald-500/30 border-4 border-emerald-500/20"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", duration: 1 }}
            >
                <div className="text-center">
                    <h3 className="font-bold text-white text-lg leading-tight">Developer</h3>
                </div>

                {/* Glow effect */}
                <div className="absolute inset-0 bg-emerald-500/30 rounded-full blur-xl -z-10 animate-pulse"></div>
            </motion.div>

            {/* Inner Orbit */}
            <OrbitRing radius={110} duration={20} items={innerItems} />

            {/* Outer Orbit */}
            <OrbitRing radius={190} duration={30} reverse items={outerItems} />

            {/* Background Decor */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[220px] h-[220px] rounded-full border border-dashed border-emerald-500/10 animate-spin-slow" style={{ animationDuration: '60s' }}></div>
                <div className="absolute w-[380px] h-[380px] rounded-full border border-emerald-500/5"></div>
            </div>
        </div>
    );
}
