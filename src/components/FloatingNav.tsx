import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Home, User, Code, Briefcase, Mail, Clock3, Sun, Moon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from './theme-provider';

const FloatingNav = () => {
    const [activeSection, setActiveSection] = useState('home');
    const navigate = useNavigate();
    const { theme, setTheme } = useTheme();

    const navItems = [
        { id: 'home', label: 'Home', icon: Home, href: '#home' },
        { id: 'about', label: 'About', icon: User, href: '#about' },
        { id: 'skills', label: 'Skills', icon: Code, href: '#skills' },
        { id: 'projects', label: 'Projects', icon: Briefcase, href: '#projects' },
        { id: 'experience', label: 'Experience', icon: Clock3, href: '#experience' },
        { id: 'contact', label: 'Contact', icon: Mail, href: '#contact' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
            const scrollPosition = window.scrollY + 200;

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (item: typeof navItems[0]) => {
        if (item.isRoute) {
            navigate(item.href);
            return;
        }

        const element = document.getElementById(item.id);
        if (element) {
            const offset = 80;
            const elementPosition = element.offsetTop - offset;
            window.scrollTo({
                top: elementPosition,
                behavior: 'smooth'
            });
        }
    };

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    return (
        <>
            {/* Desktop Navigation */}
            <nav className="fixed bottom-6 left-1/2 z-50 hidden w-max -translate-x-1/2 md:block">
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="relative"
                >
                    {/* Glow effect */}
                    <div className="absolute -inset-2 bg-gradient-to-r from-emerald-500/20 via-forest-500/20 to-lime-500/20 rounded-full blur-xl opacity-75" />

                    {/* Main nav container */}
                    <div className="relative flex items-center gap-1 px-4 py-3 bg-black/80 backdrop-blur-xl border border-emerald-500/20 rounded-full shadow-2xl">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = activeSection === item.id;

                            return (
                                <motion.button
                                    key={item.id}
                                    onClick={() => handleNavClick(item)}
                                    className={`relative flex flex-col items-center justify-center px-4 py-2 rounded-full transition-all duration-300 group ${isActive ? 'text-white' : 'text-gray-400 hover:text-emerald-300'
                                        }`}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    {/* Active background */}
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeNav"
                                            className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-forest-500 to-lime-500 rounded-full"
                                            transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}

                                    {/* Icon */}
                                    <div className="relative z-10 flex flex-col items-center gap-1">
                                        <Icon className="w-5 h-5" />
                                        <span className="text-[10px] font-medium tracking-wide">
                                            {item.label}
                                        </span>
                                    </div>

                                    {/* Hover glow */}
                                    {!isActive && (
                                        <div className="absolute inset-0 bg-emerald-500/0 group-hover:bg-emerald-500/10 rounded-full transition-colors duration-300" />
                                    )}
                                </motion.button>
                            );
                        })}

                        {/* Divider */}
                        <div className="w-px h-8 bg-emerald-500/20 mx-2" />

                        {/* Theme toggle */}
                        <motion.button
                            onClick={toggleTheme}
                            className="relative flex items-center justify-center w-10 h-10 rounded-full text-gray-400 hover:text-emerald-300 transition-colors group"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <div className="absolute inset-0 bg-emerald-500/0 group-hover:bg-emerald-500/10 rounded-full transition-colors duration-300" />
                            {theme === 'dark' ? (
                                <Moon className="w-5 h-5 relative z-10" />
                            ) : (
                                <Sun className="w-5 h-5 relative z-10" />
                            )}
                        </motion.button>
                    </div>
                </motion.div>
            </nav>

            {/* Mobile Navigation */}
            <nav className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 md:hidden pb-safe">
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="relative"
                >
                    {/* Glow effect */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 via-forest-500/20 to-lime-500/20 rounded-3xl blur-lg opacity-75" />

                    {/* Main nav container */}
                    <div className="relative flex items-center justify-around px-2 py-3 bg-black/90 backdrop-blur-xl border border-emerald-500/20 rounded-3xl shadow-2xl">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = activeSection === item.id;

                            return (
                                <motion.button
                                    key={item.id}
                                    onClick={() => handleNavClick(item)}
                                    className={`relative flex flex-col items-center justify-center px-3 py-2 rounded-2xl transition-all duration-300 min-w-[60px] ${isActive ? 'text-white' : 'text-gray-400'
                                        }`}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    {/* Active background */}
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeMobileNav"
                                            className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-forest-500 to-lime-500 rounded-2xl"
                                            transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}

                                    {/* Icon and label */}
                                    <div className="relative z-10 flex flex-col items-center gap-1">
                                        <Icon className="w-5 h-5" />
                                        <span className="text-[9px] font-medium tracking-wide">
                                            {item.label}
                                        </span>
                                    </div>
                                </motion.button>
                            );
                        })}
                        {/* Theme toggle for mobile? Usually included if user asks */}
                        <motion.button
                            onClick={toggleTheme}
                            className="relative flex flex-col items-center justify-center px-3 py-2 rounded-2xl transition-all duration-300 min-w-[60px] text-gray-400"
                            whileTap={{ scale: 0.9 }}
                        >
                            <div className="relative z-10 flex flex-col items-center gap-1">
                                {theme === 'dark' ? (
                                    <Moon className="w-5 h-5" />
                                ) : (
                                    <Sun className="w-5 h-5" />
                                )}
                                <span className="text-[9px] font-medium tracking-wide">Theme</span>
                            </div>
                        </motion.button>
                    </div>
                </motion.div>
            </nav>
        </>
    );
};

export default FloatingNav;
