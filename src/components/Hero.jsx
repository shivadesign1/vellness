import React from 'react';
import Navbar from './Navbar';
import heroImage from '../assets/hero-home-new.jpg';
import logo from '../assets/logo.png';

const Hero = () => {
    return (
        <header style={{
            position: 'relative',
            height: '100vh',
            width: '100%',
            overflow: 'hidden'
        }}>
            <Navbar />

            {/* Background Image Container */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 0
            }}>
                <img
                    src={heroImage}
                    alt="Vellness Home Setting"
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center'
                    }}
                />
                {/* Dark Gradient Overlay for text readability if needed, though design seems clean. 
                    Adding a very subtle gradient from left to make logo pop. */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(to right, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0) 60%)'
                }} />
            </div>

            <div className="container" style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>

                {/* Logo Overlay - Positioned roughly where it is in the mockup (Middle Left) */}
                <div style={{ marginTop: '-5vh', marginLeft: '5vw' }}>
                    <img
                        src={logo}
                        alt="Vellness - The Right Direction to Life"
                        style={{
                            maxWidth: '400px',
                            width: '80vw',
                            height: 'auto',
                            display: 'block'
                        }}
                    />
                </div>

                {/* Bottom Centered CTA */}
                <div style={{
                    position: 'absolute',
                    bottom: '10%',
                    left: '0',
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'center'
                }}>
                    <button style={{
                        backgroundColor: '#fff',
                        color: 'var(--color-text-main)',
                        border: 'none',
                        borderRadius: '50px',
                        padding: '1rem 3rem',
                        fontSize: '1rem',
                        fontWeight: 700,
                        letterSpacing: '1px',
                        textTransform: 'uppercase',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                        cursor: 'pointer'
                    }}>
                        Learn More
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Hero;
