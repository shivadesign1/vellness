import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import t1 from '../assets/testimonial-1.png'; // Couple
import t2 from '../assets/testimonial-2.png'; // Woman
import t3 from '../assets/testimonial-3.png'; // Man

const testimonials = [
    {
        id: 1,
        name: "Priya & Raj",
        role: "Caregivers for Parents",
        quote: "Peace of mind knowing we're getting hospital-grade accuracy for our parents right at home.",
        image: t1
    },
    {
        id: 2,
        name: "Sarah L.",
        role: "Arrhythmia Patient",
        quote: "Finally, I can send my cardiologist real, clinical data when I feel symptoms, without the anxiety.",
        image: t2
    },
    {
        id: 3,
        name: "Dr. Robert M.",
        role: "Retired Physician",
        quote: "The trace quality is indistinguishable from the machine I used in my clinic for 30 years.",
        image: t3
    }
];

const Testimonials = () => {
    return (
        <section className="section" style={{ backgroundColor: '#fff' }}>
            <div className="container">
                <h2 className="text-center" style={{ marginBottom: '3rem', fontSize: '2.5rem' }}>Trusted by Professionals & Patients</h2>

                <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                    {testimonials.map((t) => (
                        <motion.div
                            key={t.id}
                            initial="collapsed"
                            whileHover="expanded"
                            style={{
                                position: 'relative',
                                width: '300px',
                                height: '400px',
                                borderRadius: '1.5rem',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                backgroundImage: `url(${t.image})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                boxShadow: 'var(--shadow-md)'
                            }}
                        >
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 50%)',
                            }} />

                            <div style={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                right: 0,
                                padding: '2rem',
                                color: '#fff'
                            }}>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{t.name}</h3>
                                <p style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '1rem' }}>{t.role}</p>

                                <motion.div
                                    variants={{
                                        collapsed: { opacity: 0, height: 0, overflow: 'hidden' },
                                        expanded: { opacity: 1, height: 'auto' }
                                    }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                >
                                    <p style={{ fontStyle: 'italic', lineHeight: 1.5, fontSize: '1rem' }}>"{t.quote}"</p>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
