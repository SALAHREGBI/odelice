import React from 'react';
import { Link } from 'react-router-dom';

const Navigation: React.FC = () => {
    return (
        <nav className="bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                <div className="text-2xl font-bold text-green-600">Odelice</div>
                <div className="space-x-4">
                    <Link to="/" className="text-gray-700 hover:text-green-600">Home</Link>
                    <Link to="/menu" className="text-gray-700 hover:text-green-600">Menu</Link>
                    <Link to="/about" className="text-gray-700 hover:text-green-600">About</Link>
                    <Link to="/contact" className="text-gray-700 hover:text-green-600">Contact</Link>
                    <Link to="/cart" className="text-gray-700 hover:text-green-600">Cart</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;