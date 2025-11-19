import { useState } from 'react';
import { Product } from '../types';

// Mock products data
const mockProducts: Product[] = [
    {
        id: '1',
        name: 'Moroccan Pastilla',
        description: 'Traditional savory pie with chicken, almonds, and spices',
        price: 12.99,
        imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400',
        category: 'Savory'
    },
    {
        id: '2',
        name: 'Baklava',
        description: 'Sweet pastry made of layers of filo filled with chopped nuts',
        price: 8.99,
        imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400',
        category: 'Sweet'
    },
    {
        id: '3',
        name: 'Moroccan Mint Tea',
        description: 'Traditional green tea with fresh mint leaves',
        price: 4.99,
        imageUrl: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400',
        category: 'Beverages'
    },
    {
        id: '4',
        name: 'Kaab el Ghazal',
        description: 'Traditional Moroccan crescent cookies',
        price: 6.99,
        imageUrl: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400',
        category: 'Cookies'
    },
    {
        id: '5',
        name: 'Chebakia',
        description: 'Honey-soaked sesame cookies',
        price: 7.99,
        imageUrl: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400',
        category: 'Cookies'
    },
    {
        id: '6',
        name: 'Msemen',
        description: 'Traditional Moroccan square pancakes',
        price: 5.99,
        imageUrl: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400',
        category: 'Bread'
    }
];

export const useProducts = () => {
    const [products] = useState<Product[]>(mockProducts);
    const [loading] = useState<boolean>(false);
    const [error] = useState<string | null>(null);

    return { products, loading, error };
};

export default useProducts;