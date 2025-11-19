import React from 'react';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import Container from '../components/shared/Container';
import { useCart } from '../hooks/useCart';
import { Product } from '../types';

const Menu: React.FC = () => {
    const { products } = useProducts();
    const { addToCart } = useCart();

    const handleAddToCart = (product: Product) => {
        addToCart({
            id: product.id,
            productId: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    };

    return (
        <div className="bg-beige min-h-screen py-16">
            <Container>
                <div className="text-center mb-12">
                    <h1 className="text-5xl md:text-6xl font-serif font-bold text-gold mb-4">Nos Produits</h1>
                    <div className="flex items-center justify-center py-4">
                        <div className="h-px bg-gold w-24 relative">
                            <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-beige px-4">
                                <div className="w-2 h-2 bg-gold rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {products.map(product => (
                        <ProductCard 
                            key={product.id} 
                            image={product.imageUrl}
                            title={product.name}
                            price={product.price}
                            onAddToCart={() => handleAddToCart(product)}
                        />
                    ))}
                </div>
            </Container>
        </div>
    );
};

export default Menu;