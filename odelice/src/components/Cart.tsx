import React from 'react';
import { useCart } from '../hooks/useCart';
import Container from './shared/Container';
import Button from './shared/Button';

const Cart: React.FC = () => {
    const { cartItems, removeFromCart, updateQuantity, totalAmount } = useCart();

    return (
        <Container>
            <h1 className="text-3xl font-bold text-center my-8">Your Cart</h1>
            {cartItems.length === 0 ? (
                <p className="text-center text-lg">Your cart is empty.</p>
            ) : (
                <div>
                    <ul className="space-y-4">
                        {cartItems.map(item => (
                            <li key={item.id} className="flex justify-between items-center border-b pb-4">
                                <div className="flex-1">
                                    <h2 className="font-semibold text-xl">{item.name}</h2>
                                    <p className="text-gray-600">Price: ${item.price.toFixed(2)}</p>
                                    <div className="mt-2">
                                        <label className="mr-2">Quantity:</label>
                                        <input
                                            type="number"
                                            value={item.quantity}
                                            onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                                            className="w-16 border rounded p-1"
                                            min="1"
                                        />
                                    </div>
                                    <p className="mt-2 font-semibold">Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                                <Button onClick={() => removeFromCart(item.id)}>Remove</Button>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-6 flex justify-between items-center border-t pt-4">
                        <h2 className="text-2xl font-bold">Total: ${totalAmount.toFixed(2)}</h2>
                        <Button onClick={() => alert('Proceeding to checkout')}>Checkout</Button>
                    </div>
                </div>
            )}
        </Container>
    );
};

export default Cart;