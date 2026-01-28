import React from 'react';
import { motion } from 'framer-motion';
import productImage from '../assets/product-showcase.jpg';

// Simulate a strip by repeating the image or using multiple placeholders if available
// For this demo, we'll use the product image and some variations/placeholders to verify the loop
const slides = [
    { id: 1, image: productImage, alt: 'Vellness Vest Front' },
    { id: 2, image: productImage, alt: 'Vellness Vest Side' }, // Placeholder reuse
    { id: 3, image: productImage, alt: 'Vellness Vest Detail' }, // Placeholder reuse
    { id: 4, image: productImage, alt: 'Vellness Vest Back' }, // Placeholder reuse
];

const ProductSlider = () => {
    return (
        <section className="section" style={{ overflow: 'hidden', padding: '4rem 0', background: 'var(--color-bg-primary)' }}>
            <div className="container" style={{ marginBottom: '2rem' }}>
                <h2 className="text-center" style={{ fontSize: '2rem', color: 'var(--color-accent)' }}>360° Clinical Design</h2>
            </div>

            <div style={{ position: 'relative', width: '100%', display: 'flex' }}>
                <motion.div
                    style={{ display: 'flex', gap: '2rem', minWidth: '100%' }}
                    animate={{ x: ['0%', '-50%'] }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 20,
                            ease: "linear",
                        },
                    }}
                >
                    {/* Duplicate the array to create an infinite loop effect */}
                    {[...slides, ...slides].map((slide, index) => (
                        <div
                            key={index}
                            style={{
                                flex: '0 0 300px',
                                height: '300px',
                                borderRadius: '1.5rem',
                                overflow: 'hidden',
                                boxShadow: 'var(--shadow-md)',
                                background: '#fff',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            <img
                                src={slide.image}
                                alt={slide.alt}
                                style={{ height: '100%', width: 'auto', objectFit: 'cover' }}
                            />
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default ProductSlider;
