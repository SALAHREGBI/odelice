import React from 'react';
import Container from '../components/shared/Container';
import { motion } from 'framer-motion';

const About: React.FC = () => {
    return (
        <div className="bg-beige">
            <Container>
                <div className="py-16">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-serif font-bold text-gold mb-6">Qui Somme nous</h1>
                        <div className="flex items-center justify-center py-4">
                            <div className="h-px bg-gold w-24 relative">
                                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-beige px-4">
                                    <div className="w-2 h-2 bg-gold rounded-full"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="mb-12"
                        >
                            <h2 className="text-3xl font-serif font-bold text-dark-brown mb-6">Notre Histoire</h2>
                            
                            <div className="space-y-8 text-brown leading-relaxed font-serif">
                                <div>
                                    <h3 className="text-2xl font-bold text-dark-brown mb-4 uppercase">Maison de qualité</h3>
                                    <p className="mb-4 text-lg">
                                        Fondée en 2007, Au cœur de Fès, situé dans une jolie villa comme son nom l'indique, l'adresse idéale pour un tête-à-tête ou un repas en famille, qui dispose d'une terrasse parfaitement plaisante.
                                    </p>
                                    <p className="text-lg">
                                        Notre chef pâtissier prépare tous types de pâtisseries aux goûts uniques pour vos anniversaires, baptêmes ou mariages.
                                    </p>
                                </div>

                                <div className="mt-8">
                                    <h3 className="text-2xl font-bold text-dark-brown mb-4 uppercase">Des délices pour tout les goûts</h3>
                                    <p className="mb-4 text-lg">
                                        A l'étage vous retrouverez nos tables cozy pour une expérience savoureuse.
                                    </p>
                                    <p className="text-lg">
                                        N'oubliez pas de faire un tour à l'espace pâtisserie au rez-de-chaussée disposant d'une devanture avec une multitude de choix entre Viennoiserie, Pâtisserie, Gâteaux, Beldi et Salé.
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="bg-beige-light rounded-lg p-8 border border-gold/20"
                        >
                            <h2 className="text-2xl font-serif font-bold text-dark-brown mb-6 text-center">Nos Services</h2>
                            <div className="grid md:grid-cols-3 gap-8">
                                <div className="text-center">
                                    <div className="text-6xl mb-4">🥖</div>
                                    <h3 className="font-bold text-lg mb-2 text-dark-brown">Boulangerie</h3>
                                    <p className="text-sm text-brown">
                                        Pain frais préparé avec passion
                                    </p>
                                </div>
                                <div className="text-center">
                                    <div className="text-6xl mb-4">🍰</div>
                                    <h3 className="font-bold text-lg mb-2 text-dark-brown">Pâtisserie</h3>
                                    <p className="text-sm text-brown">
                                        Délices et gourmandises
                                    </p>
                                </div>
                                <div className="text-center">
                                    <div className="text-6xl mb-4">🍽️</div>
                                    <h3 className="font-bold text-lg mb-2 text-dark-brown">Restaurant</h3>
                                    <p className="text-sm text-brown">
                                        Cuisine marocaine authentique
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default About;