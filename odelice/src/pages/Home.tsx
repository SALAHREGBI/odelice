import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Container from '../components/shared/Container';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import { useCart } from '../hooks/useCart';
import { Product } from '../types';

const Home: React.FC = () => {
    const { products } = useProducts();
    const { addToCart } = useCart();
    const [currentBoulangerie, setCurrentBoulangerie] = useState(0);
    const [currentPatisserie, setCurrentPatisserie] = useState(0);
    const [currentRestaurant, setCurrentRestaurant] = useState(0);
    const [galleryFilter, setGalleryFilter] = useState('All');

    const handleAddToCart = (product: Product) => {
        addToCart({
            id: product.id,
            productId: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    };

    const boulangerieProducts = products.filter(p => p.category === 'Bread').slice(0, 4);
    const patisserieProducts = products.filter(p => p.category === 'Sweet').slice(0, 4);
    const restaurantProducts = products.filter(p => p.category === 'Salé' || p.category === 'Savory').slice(0, 4) || products.slice(0, 4);

    const galleryFilters = ['All', 'Boulangerie', 'Pâtisserie', 'Viennoiserie', 'Salé', 'Traiteur'];
    const getFilteredProducts = () => {
        if (galleryFilter === 'All') return products;
        const categoryMap: { [key: string]: string } = {
            'Boulangerie': 'Bread',
            'Pâtisserie': 'Sweet',
            'Viennoiserie': 'Sweet',
            'Salé': 'Salé'
        };
        return products.filter(p => p.category === categoryMap[galleryFilter] || galleryFilter === 'All');
    };
    const galleryProducts = getFilteredProducts();

    return (
        <div className="bg-beige">
            {/* Hero Section */}
            <section className="relative py-20 md:py-32 bg-beige overflow-hidden">
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 20 Q60 30 70 20 T90 20' stroke='%23C09B5B' fill='none' stroke-width='0.5'/%3E%3C/svg%3E")`,
                        backgroundRepeat: 'repeat'
                    }}></div>
                </div>
                <Container>
                    <div className="text-center relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h1 className="text-5xl md:text-7xl font-serif text-gold font-bold mb-4 tracking-wide">
                                PRÉPARÉ AVEC PASSION
                            </h1>
                            <p className="text-lg md:text-xl text-brown max-w-3xl mx-auto mb-8 leading-relaxed font-serif">
                                Une bonne pâte est pour nous la base d'un bon goût, notre objectif est de satisfaire nos clients, notre pain est aussi bon pour votre santé qu'il l'est pour votre palais !
                            </p>
                            <Link to="/menu">
                                <button className="bg-transparent border-2 border-gold text-brown px-8 py-3 font-semibold hover:bg-gold hover:text-white transition-colors duration-300 mb-8">
                                    Voir Plus
                                </button>
                            </Link>
                            <div className="text-gold text-2xl font-serif italic mt-8">
                                #Boulangerie
                            </div>
                        </motion.div>
                    </div>
                </Container>
            </section>

            {/* Decorative Separator */}
            <div className="flex items-center justify-center py-6">
                <div className="h-px bg-gold w-32 relative">
                    <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-beige px-4">
                        <div className="w-2 h-2 bg-gold rounded-full"></div>
                    </div>
                </div>
            </div>

            {/* Notre Histoire Section */}
            <section className="py-16 bg-beige">
                <Container>
                    <div className="text-center mb-12">
                        <h2 className="text-5xl md:text-6xl font-serif text-gold font-bold mb-4">Notre Histoire</h2>
                        <div className="flex items-center justify-center py-4">
                            <div className="h-px bg-gold w-24 relative">
                                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-beige px-4">
                                    <div className="w-2 h-2 bg-gold rounded-full"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Boulangerie Section - Split Layout */}
            <section className="py-16 bg-beige">
                <Container>
                    <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                        {/* Left Side - Image */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="order-2 md:order-1"
                        >
                            <div className="bg-white rounded-lg shadow-lg p-4">
                                <div className="aspect-square bg-gradient-to-br from-amber-100 to-yellow-200 rounded-lg flex items-center justify-center">
                                    <span className="text-9xl">🥖</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Side - Text & CTA */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="order-1 md:order-2"
                        >
                            <h2 className="text-4xl md:text-5xl font-serif text-dark-brown font-bold mb-6">Boulangerie</h2>
                            <h3 className="text-xl md:text-2xl text-brown font-semibold mb-4">
                                UNE BONNE PATE EST POUR NOUS LA BASE ESSENTIELLE D'UN BON GOUT
                            </h3>
                            <p className="text-brown leading-relaxed mb-6">
                                Une bonne pâte est pour nous la base d'un bon goût, notre objectif est de satisfaire nos clients, notre pain est aussi bon pour votre santé qu'il l'est pour votre palais !
                            </p>
                            <Link to="/menu">
                                <button className="bg-gold text-white px-8 py-3 font-semibold hover:bg-gold-dark transition-colors duration-300">
                                    Voir la recette
                                </button>
                            </Link>
                        </motion.div>
                    </div>

                    {/* Featured Products - Boulangerie */}
                    <div className="mb-16">
                        <h3 className="text-3xl font-serif text-dark-brown text-center mb-8">Les produits vedettes</h3>
                        <div className="overflow-x-auto pb-4">
                            <div className="flex space-x-6 min-w-max">
                                {boulangerieProducts.map((product, index) => (
                                    <motion.div
                                        key={product.id}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        viewport={{ once: true }}
                                        className="flex-shrink-0 w-64"
                                    >
                                        <ProductCard 
                                            image={product.imageUrl}
                                            title={product.name}
                                            price={product.price}
                                            onAddToCart={() => handleAddToCart(product)}
                                        />
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Pâtisserie Section - Split Layout */}
            <section className="py-16 bg-beige-light">
                <Container>
                    <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                        {/* Left Side - Text & CTA */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl md:text-5xl font-serif text-dark-brown font-bold mb-6">Pâtisserie</h2>
                            <div className="space-y-4 mb-6">
                                <div className="h-8 bg-gold/30 rounded"></div>
                                <div className="h-8 bg-gold/30 rounded"></div>
                                <div className="h-8 bg-gold/30 rounded"></div>
                            </div>
                            <Link to="/menu">
                                <button className="bg-gold text-white px-8 py-3 font-semibold hover:bg-gold-dark transition-colors duration-300">
                                    Voir la galerie
                                </button>
                            </Link>
                        </motion.div>

                        {/* Right Side - Image */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <div className="bg-white rounded-lg shadow-lg p-4">
                                <div className="aspect-square bg-gradient-to-br from-pink-100 to-rose-200 rounded-lg flex items-center justify-center">
                                    <span className="text-9xl">🍰</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Featured Products - Pâtisserie */}
                    <div>
                        <h3 className="text-3xl font-serif text-dark-brown text-center mb-8">Les produits vedettes</h3>
                        <div className="overflow-x-auto pb-4">
                            <div className="flex space-x-6 min-w-max">
                                {patisserieProducts.map((product, index) => (
                                    <motion.div
                                        key={product.id}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        viewport={{ once: true }}
                                        className="flex-shrink-0 w-64"
                                    >
                                        <ProductCard 
                                            image={product.imageUrl}
                                            title={product.name}
                                            price={product.price}
                                            onAddToCart={() => handleAddToCart(product)}
                                        />
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Restaurant Section - Split Layout */}
            <section className="py-16 bg-beige">
                <Container>
                    <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                        {/* Left Side - Image */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <div className="bg-white rounded-lg shadow-lg p-4">
                                <div className="aspect-square bg-gradient-to-br from-amber-100 to-orange-200 rounded-lg flex items-center justify-center">
                                    <span className="text-9xl">🍽️</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Side - Text & CTA */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl md:text-5xl font-serif text-dark-brown font-bold mb-6">Restaurant</h2>
                            <div className="space-y-4 mb-6">
                                <div className="h-8 bg-gold/30 rounded"></div>
                            </div>
                            <Link to="/menu">
                                <button className="bg-gold text-white px-8 py-3 font-semibold hover:bg-gold-dark transition-colors duration-300">
                                    Voir la galerie
                                </button>
                            </Link>
                        </motion.div>
                    </div>

                    {/* Featured Meals - Restaurant */}
                    <div>
                        <h3 className="text-3xl font-serif text-dark-brown text-center mb-8">Les repas vedettes</h3>
                        <div className="overflow-x-auto pb-4">
                            <div className="flex space-x-6 min-w-max">
                                {restaurantProducts.map((product, index) => (
                                    <motion.div
                                        key={product.id}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        viewport={{ once: true }}
                                        className="flex-shrink-0 w-64"
                                    >
                                        <ProductCard 
                                            image={product.imageUrl}
                                            title={product.name}
                                            price={product.price}
                                            onAddToCart={() => handleAddToCart(product)}
                                        />
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Maison de Qualité Section */}
            <section className="py-16 bg-beige">
                <Container>
                    <div className="max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="text-center mb-12"
                        >
                            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
                                <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center mb-6">
                                    <span className="text-8xl">☕</span>
                                </div>
                                <h3 className="text-2xl font-bold text-dark-brown mb-4">MAISON DE QUALITÉ</h3>
                                <div className="h-4 bg-gold rounded mx-auto w-24"></div>
                            </div>
                        </motion.div>
                    </div>
                </Container>
            </section>

            {/* Des Délices Section */}
            <section className="py-16 bg-beige-light">
                <Container>
                    <div className="max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="text-center"
                        >
                            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
                                <div className="aspect-video bg-gradient-to-br from-pink-100 to-purple-200 rounded-lg flex items-center justify-center mb-6">
                                    <span className="text-8xl">🎂</span>
                                </div>
                                <h3 className="text-2xl font-bold text-dark-brown mb-4">DES DÉLICES POUR TOUT LES GOÛTS</h3>
                                <div className="h-4 bg-gold rounded mx-auto w-24"></div>
                            </div>
                            <div className="flex items-center justify-center py-4">
                                <div className="h-px bg-gold w-32 relative">
                                    <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-beige-light px-4">
                                        <div className="w-2 h-2 bg-gold rounded-full"></div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </Container>
            </section>

            {/* Gallery Section */}
            <section className="py-16 bg-beige">
                <Container>
                    <div className="text-center mb-8">
                        <h2 className="text-5xl md:text-6xl font-bold text-gold mb-6">Galerie</h2>
                        <div className="flex flex-wrap justify-center gap-4 mb-8">
                            {galleryFilters.map((filter) => (
                                <button
                                    key={filter}
                                    onClick={() => setGalleryFilter(filter)}
                                    className={`px-6 py-2 font-semibold transition-colors duration-300 ${
                                        galleryFilter === filter
                                            ? 'bg-gold text-white'
                                            : 'bg-white text-brown border-2 border-gold hover:bg-gold/10'
                                    }`}
                                >
                                    {filter}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
                        {galleryProducts.map((product, index) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.05 }}
                                viewport={{ once: true }}
                                className="aspect-square bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
                            >
                                <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative overflow-hidden">
                                    {product.imageUrl ? (
                                        <img 
                                            src={product.imageUrl} 
                                            alt={product.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                        />
                                    ) : (
                                        <span className="text-6xl">🍰</span>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <div className="absolute bottom-4 left-4 right-4 text-white">
                                            <h3 className="font-semibold text-sm">{product.name}</h3>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    <div className="flex justify-center gap-2">
                        <button className="w-2 h-2 rounded-full bg-gold"></button>
                        <button className="w-2 h-2 rounded-full bg-gold/30"></button>
                        <button className="w-2 h-2 rounded-full bg-gold/30"></button>
                    </div>
                </Container>
            </section>

            {/* Google Reviews Section */}
            <section className="py-16 bg-gold relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `radial-circle(circle, #fff, 1px)`,
                        backgroundSize: '20px 20px'
                    }}></div>
                </div>
                <Container>
                    <div className="text-center relative z-10">
                        <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">La Villa</h2>
                        <div className="flex items-center justify-center">
                            <Link to="/contact" className="flex items-center text-white hover:text-beige transition-colors">
                                <span className="text-xl mr-2">Google reviews</span>
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Final Message Section */}
            <section className="py-16 bg-beige">
                <Container>
                    <div className="text-center">
                        <p className="text-2xl md:text-3xl font-serif text-dark-brown max-w-3xl mx-auto">
                            La Villa est votre adresse pour les saveurs d'hier et d'aujourd'hui.
                        </p>
                    </div>
                </Container>
            </section>
        </div>
    );
};

export default Home;
