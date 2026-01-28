import React from 'react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: '#2C3E50', color: '#fff', padding: '4rem 0' }}>
            <div className="container">
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '3rem' }}>
                    <div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#fff' }}>Vellness</h3>
                        <p style={{ color: '#94a3b8', maxWidth: '300px' }}>
                            Hospital accuracy. Home comfort.
                        </p>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '1rem', color: '#e2e8f0' }}>Product</h4>
                        <ul style={{ listStyle: 'none', color: '#94a3b8' }}>
                            <li style={{ marginBottom: '0.5rem' }}>Features</li>
                            <li style={{ marginBottom: '0.5rem' }}>How it works</li>
                            <li style={{ marginBottom: '0.5rem' }}>Pricing</li>
                        </ul>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '1rem', color: '#e2e8f0' }}>Company</h4>
                        <ul style={{ listStyle: 'none', color: '#94a3b8' }}>
                            <li style={{ marginBottom: '0.5rem' }}>About Us</li>
                            <li style={{ marginBottom: '0.5rem' }}>Contact</li>
                            <li style={{ marginBottom: '0.5rem' }}>Privacy Policy</li>
                        </ul>
                    </div>
                </div>
                <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #334155', textAlign: 'center', color: '#64748B' }}>
                    &copy; {new Date().getFullYear()} Vellness Inc. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
