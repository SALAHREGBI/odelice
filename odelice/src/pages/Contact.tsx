import React from 'react';
import Container from '../components/shared/Container';
import Button from '../components/shared/Button';

const Contact: React.FC = () => {
    return (
        <Container>
            <h1 className="text-4xl font-bold text-center my-8">Contact Us</h1>
            <p className="text-center mb-4">We would love to hear from you! Reach out to us through the form below or via WhatsApp.</p>
            
            <form className="max-w-lg mx-auto">
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-2" htmlFor="name">Name</label>
                    <input className="w-full p-2 border border-gray-300 rounded" type="text" id="name" required />
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-2" htmlFor="email">Email</label>
                    <input className="w-full p-2 border border-gray-300 rounded" type="email" id="email" required />
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-2" htmlFor="message">Message</label>
                    <textarea className="w-full p-2 border border-gray-300 rounded" id="message" rows={4} required></textarea>
                </div>
                <Button type="submit" className="w-full">Send Message</Button>
            </form>

            <div className="mt-8 text-center">
                <h2 className="text-2xl font-semibold">WhatsApp Us</h2>
                <a href="https://wa.me/yourwhatsapplink" className="text-blue-500 underline">Click here to chat with us on WhatsApp!</a>
            </div>
        </Container>
    );
};

export default Contact;