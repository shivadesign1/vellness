import React from 'react';
import productImage from '../assets/product-showcase.jpg';

const ProductShowcase = () => {
    return (
        <section className="section" style={{ backgroundColor: 'var(--color-bg-primary)', overflow: 'hidden' }}>
            <div className="container">
                <div style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: '4rem',
                    flexWrap: 'wrap'
                }}>
                    <div style={{ flex: 1, minWidth: '300px' }}>
                        <div style={{
                            position: 'relative',
                            borderRadius: '2rem',
                            overflow: 'hidden',
                            boxShadow: 'var(--shadow-soft)',
                            backgroundColor: '#fff',
                        }}>
                            <img
                                src={productImage}
                                alt="Vellness Device on Mannequin"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </div>
                    </div>

                    <div style={{ flex: 1, minWidth: '300px' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Clinical fidelity. Patient-centered design.</h2>
                        <ul style={{ listStyle: 'none' }}>
                            {[
                                "Biocompatible fabric sensors",
                                "Machine washable sash",
                                "Diagnostic 12-lead array",
                                "Single-button operation"
                            ].map((item, index) => (
                                <li key={index} style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    marginBottom: '1rem',
                                    fontSize: '1.25rem',
                                    color: 'var(--color-text-main)'
                                }}>
                                    <span style={{
                                        display: 'inline-block',
                                        width: '24px',
                                        height: '24px',
                                        borderRadius: '50%',
                                        backgroundColor: 'var(--color-success)',
                                        marginRight: '1rem',
                                        flexShrink: 0
                                    }} />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductShowcase;
