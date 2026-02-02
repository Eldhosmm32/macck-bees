'use client';

import { motion } from 'motion/react';
import { Logo } from './Logo';
import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';

const navLinks = [
    { href: '/#hero', label: 'Home' },
    { href: '/#features', label: 'Features' },
    { href: '/#services', label: 'Services' },
    { href: '/#testimonials', label: 'Testimonials' },
    { href: '/#techstack', label: 'Techstack' },
    { href: '/#contact', label: 'Contact' },
];

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const popoverRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    const toggleMenu = () => setIsMenuOpen((prev) => !prev);
    const closeMenu = () => setIsMenuOpen(false);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                isMenuOpen &&
                popoverRef.current &&
                buttonRef.current &&
                !popoverRef.current.contains(event.target as Node) &&
                !buttonRef.current.contains(event.target as Node)
            ) {
                closeMenu();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isMenuOpen]);

    return (
        <nav className="sticky top-0 py-4 md:py-6 z-50  ">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    className="flex items-center justify-between gap-4 bg-white/5 py-2 px-4 sm:px-6 md:px-8 rounded-2xl sm:rounded-3xl md:rounded-4xl border border-white/10 backdrop-invert-20 backdrop-blur-sm"
                    initial={{ opacity: 0, y: '-1rem' }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                    <Logo />

                    {/* Desktop nav links - hidden on mobile/tablet */}
                    <ul className="hidden lg:flex gap-6 xl:gap-10 font-light">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <motion.div whileHover={{ y: -2 }} transition={{ type: 'spring', stiffness: 400, damping: 17 }}>
                                    <Link
                                        href={link.href}
                                        className="hover:opacity-80 transition-opacity whitespace-nowrap block"
                                    >
                                        {link.label}
                                    </Link>
                                </motion.div>
                            </li>
                        ))}
                    </ul>

                    {/* Hamburger button + popover - visible on mobile/tablet */}
                    <div className="relative lg:hidden">
                        <button
                            ref={buttonRef}
                            type="button"
                            onClick={toggleMenu}
                            className="flex flex-col justify-center items-center w-10 h-10 rounded-lg hover:bg-white/5 transition-colors aria-expanded:bg-white/5"
                            aria-expanded={isMenuOpen}
                            aria-haspopup="true"
                            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                        >
                            <span
                                className={`block w-5 h-0.5 bg-current rounded-full transition-all duration-300 ${
                                    isMenuOpen
                                        ? 'rotate-45 translate-y-1'
                                        : '-translate-y-1.5'
                                }`}
                            />
                            <span
                                className={`block w-5 h-0.5 bg-current rounded-full transition-all duration-300 ${
                                    isMenuOpen ? 'opacity-0 scale-0' : 'opacity-100'
                                }`}
                            />
                            <span
                                className={`block w-5 h-0.5 bg-current rounded-full transition-all duration-300 ${
                                    isMenuOpen
                                        ? '-rotate-45 -translate-y-1'
                                        : 'translate-y-1.5'
                                }`}
                            />
                        </button>

                        {/* Popover menu */}
                        <div
                            ref={popoverRef}
                            role="menu"
                            aria-orientation="vertical"
                            className={`absolute right-0 top-full z-50 mt-2 min-w-48 rounded-xl border border-white/10 bg-white/90 shadow-lg backdrop-blur-lg transition-all duration-200 ease-out ${
                                isMenuOpen
                                    ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                                    : 'opacity-0 scale-95 -translate-y-1 pointer-events-none'
                            }`}
                        >
                            <ul className="py-2">
                                {navLinks.map((link) => (
                                    <li key={link.href} role="none">
                                        <Link
                                            href={link.href}
                                            onClick={closeMenu}
                                            role="menuitem"
                                            className="block px-4 py-2.5 font-light text-foreground hover:bg-accent/50 transition-colors first:rounded-t-[0.6875rem] last:rounded-b-[0.6875rem]"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </motion.div>
            </div>
        </nav>
    );
};

export default Navbar;