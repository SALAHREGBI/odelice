import React from 'react';
import { useCart } from '../hooks/useCart';
import Cart from '../components/Cart';
import Container from '../components/shared/Container';

const CartPage: React.FC = () => {
    return (
        <Container>
            <Cart />
        </Container>
    );
};

export default CartPage;