import React from 'react';
import { useParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { Product } from '../types';
import Container from '../components/shared/Container';
import Button from '../components/shared/Button';
import { motion } from 'framer-motion';
import { useCart } from '../hooks/useCart';
import ProductCard from '../components/ProductCard';

const ProductDetails: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { products } = useProducts();
    const { addToCart } = useCart();
    const product: Product | undefined = products.find((p) => p.id === id);

    if (!product) {
        return (
            <Container>
                <div className="text-center py-20">
                    <h1 className="text-3xl font-bold">Product not found</h1>
                </div>
            </Container>
        );
    }

    const handleAddToCart = () => {
        addToCart({
            id: product.id,
            productId: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    };

    const recommendedProducts = products.filter(p => p.id !== id).slice(0, 3);

    return (
        <Container>
            <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ duration: 0.5 }}
                className="flex flex-col md:flex-row items-start py-8"
            >
                <img src={product.imageUrl} alt={product.name} className="w-full md:w-1/2 rounded-lg shadow-lg" />
                <div className="md:ml-8 mt-4 md:mt-0">
                    <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
                    <p className="text-lg text-gray-600 mt-2">{product.description}</p>
                    <p className="text-xl font-semibold text-gray-800 mt-4">Price: ${product.price.toFixed(2)}</p>
                    <Button onClick={handleAddToCart} className="mt-6">Add to Cart</Button>
                </div>
            </motion.div>
            {recommendedProducts.length > 0 && (
                <div className="mt-10">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Recommended Products</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {recommendedProducts.map(recProduct => (
                            <ProductCard
                                key={recProduct.id}
                                image={recProduct.imageUrl}
                                title={recProduct.name}
                                price={recProduct.price}
                                onAddToCart={() => addToCart({
                                    id: recProduct.id,
                                    productId: recProduct.id,
                                    name: recProduct.name,
                                    price: recProduct.price,
                                    quantity: 1
                                })}
                            />
                        ))}
                    </div>
                </div>
            )}
        </Container>
    );
};

export default ProductDetails;