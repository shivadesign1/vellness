import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
// Using the new uploaded image for the 3D model component
import modelImage from '../assets/interactive-comp.png';

const Model3DCarousel = () => {
    // This component simulates a 3D rotation by using drag to rotate (or just looking like a carousel).
    // Beause we don't have a real 3D model, we'll simulate the "Carousel" feel with the image provided.
    // The user asked for "Model should rotate slowly like a carousel... Drag or hover to rotate".
    // Without a sprite sheet, we can't do true 3D. We will rotate a container 3d-style.

    // However, if the uploaded image is indeed a sprite-sheet it would be different.
    // Assuming single image for now, we'll do a 3D card rotation effect.

    const x = useMotionValue(0);
    const rotateY = useTransform(x, [-200, 200], [-30, 30]);

    return (
        <section className="section" style={{ backgroundColor: 'var(--color-bg-primary)', perspective: '1000px', overflow: 'hidden' }}>
            <div className="container" style={{ textAlign: 'center' }}>
                <h2 style={{ marginBottom: '1rem', fontSize: '2.5rem' }}>Interactive Clinical View</h2>
                <p className="text-muted" style={{ marginBottom: '3rem', fontSize: '1.2rem' }}>Drag to inspect the ergonomic sensor array.</p>

                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '500px' }}>
                    <motion.div
                        style={{
                            width: '300px',
                            height: '500px',
                            cursor: 'grab',
                            rotateY,
                            x
                        }}
                        drag="x"
                        dragConstraints={{ left: -50, right: 50 }}
                        whileTap={{ cursor: 'grabbing' }}
                        animate={{ rotateY: [0, 360] }}
                        transition={{
                            rotateY: {
                                repeat: Infinity,
                                duration: 20,
                                ease: "linear"
                            }
                        }}
                    // Reset drag interaction to allow auto-spin unless dragged
                    >
                        <img
                            src={modelImage}
                            alt="Interactive 3D View"
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'contain',
                                filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.15))'
                            }}
                        />
                    </motion.div>
                </div>
                <p style={{ marginTop: '2rem', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                    *Simulated 3D View
                </p>
            </div>
        </section>
    );
};

export default Model3DCarousel;
