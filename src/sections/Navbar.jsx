import { useEffect, useRef, useState } from 'react';

import { navLinks } from '../constants/index.js';

const NavItems = ({ onClick = () => { } }) => (
    <ul className="nav-ul">
        {navLinks.map((item) => (
            <li key={item.id} className="nav-li">
                <a href={item.href} download={item.name === "Resume"} className="nav-li_a" onClick={onClick}>
                    {item.name}
                </a>
            </li>
        ))}
    </ul>
);

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const header = useRef(null);

    useEffect(() => {
        const intro = document.querySelector('#home .intro');
        if (!intro) return;
        const update = () => {
            const { top, bottom } = intro.getBoundingClientRect();
            // Travel out with the hero, then return in the gap before About.
            const offset = Math.max(0, Math.min(-top, bottom, 100));
            header.current.style.setProperty('--nav-offset', -offset + 'px');
        };
        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        return () => {
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, []);

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    return (
        <header ref={header} className="portfolio-nav fixed top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-7xl z-50 rounded-full glassmorphism border border-white/5 shadow-2xl px-6 transition-colors duration-300">
            <div className="mx-auto">
                <div className="flex justify-between items-center py-3 mx-auto c-space">
                    <a href="#home" onClick={closeMenu} className="text-neutral-400 font-bold text-xl hover:text-white transition-colors flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-purple-500 shadow-[0_0_8px_#a855f7] animate-pulse" />
                        Kiranjeet
                    </a>

                    <button
                        onClick={toggleMenu}
                        className="text-neutral-400 hover:text-white lg:hidden flex"
                        aria-expanded={isOpen} aria-label="Toggle menu">
                        <img src={isOpen ? 'assets/close.svg' : 'assets/menu.svg'} alt="toggle" className="w-6 h-6" />
                    </button>

                    <nav className="lg:flex hidden">
                        <NavItems />
                    </nav>
                </div>
            </div>

            <div hidden={!isOpen} className={`nav-sidebar rounded-2xl ${isOpen ? 'max-h-screen mt-2 border border-white/5' : 'max-h-0'}`}>
                <nav className="p-5">
                    <NavItems onClick={closeMenu} />
                </nav>
            </div>
        </header>
    );
};

export default Navbar;