import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../hooks/useCart';

const Header: React.FC = () => {
    const { getTotalItems } = useCart();
    const cartItemCount = getTotalItems();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    return (
        <header className="bg-beige sticky top-0 z-50 border-b border-gold/20">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center py-6">
                    {/* Logo */}
                    <Link to="/" className="flex items-center">
                        <div className="text-center">
                            <div className="flex items-center justify-center mb-1">
                                <svg className="w-5 h-5 text-gold mr-2" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M10 2L3 8v10h3v-6h8v6h3V8l-7-6z"/>
                                </svg>
                            </div>
                            <h1 className="text-3xl md:text-4xl font-serif text-gold font-bold tracking-wider">
                                ODELICE
                            </h1>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-8">
                        <Link 
                            to="/" 
                            className={`font-medium transition-colors ${
                                location.pathname === '/' 
                                    ? 'text-gold border-b-2 border-gold' 
                                    : 'text-brown hover:text-gold'
                            } pb-1`}
                        >
                            Accueil
                        </Link>
                        <Link 
                            to="/menu" 
                            className={`font-medium transition-colors ${
                                location.pathname === '/menu' 
                                    ? 'text-gold border-b-2 border-gold' 
                                    : 'text-brown hover:text-gold'
                            } pb-1`}
                        >
                            Nos Produits
                        </Link>
                        <Link 
                            to="/about" 
                            className={`font-medium transition-colors ${
                                location.pathname === '/about' 
                                    ? 'text-gold border-b-2 border-gold' 
                                    : 'text-brown hover:text-gold'
                            } pb-1`}
                        >
                            Qui Somme nous
                        </Link>
                        <Link 
                            to="/contact" 
                            className={`font-medium transition-colors ${
                                location.pathname === '/contact' 
                                    ? 'text-gold border-b-2 border-gold' 
                                    : 'text-brown hover:text-gold'
                            } pb-1`}
                        >
                            Contact
                        </Link>
                    </nav>

                    {/* Right Icons */}
                    <div className="flex items-center space-x-4">
                        <Link to="/cart" className="text-brown hover:text-gold relative transition-colors">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            {cartItemCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-gold text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                                    {cartItemCount}
                                </span>
                            )}
                        </Link>
                        <button 
                            className="lg:hidden text-brown"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="lg:hidden pb-4 border-t border-gold/20">
                        <nav className="flex flex-col space-y-3 pt-4">
                            <Link to="/" className="text-brown hover:text-gold font-medium py-2">Accueil</Link>
                            <Link to="/menu" className="text-brown hover:text-gold font-medium py-2">Nos Produits</Link>
                            <Link to="/about" className="text-brown hover:text-gold font-medium py-2">Qui Somme nous</Link>
                            <Link to="/contact" className="text-brown hover:text-gold font-medium py-2">Contact</Link>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;