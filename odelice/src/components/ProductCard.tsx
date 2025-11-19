import React from 'react';
import { motion } from 'framer-motion';
import Button from './shared/Button';

interface ProductCardProps {
  image: string;
  title: string;
  price: number;
  onAddToCart: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ image, title, price, onAddToCart }) => {
  return (
    <motion.div
      className="bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
      whileHover={{ scale: 1.02 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="relative overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-64 object-cover transition-transform duration-300 hover:scale-110" 
        />
        <div className="absolute top-2 right-2 bg-gold text-white px-2 py-1 rounded text-xs font-semibold">
          NEW
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-dark-brown mb-2">{title}</h3>
        <p className="text-2xl font-bold text-gold mb-4">${price.toFixed(2)}</p>
        <Button 
          onClick={onAddToCart} 
          className="w-full bg-gold hover:bg-gold-dark text-white font-semibold py-3 transition-colors"
        >
          Add to Cart
        </Button>
      </div>
    </motion.div>
  );
};

export default ProductCard;