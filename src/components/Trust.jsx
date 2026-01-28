import React from 'react';

const Trust = () => {
    return (
        <section className="section" style={{ backgroundColor: 'var(--color-bg-secondary)', textAlign: 'center' }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Encrypted. Compliant. Secure.</h2>
                <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)', marginBottom: '3rem' }}>
                    Your cardiac data is sensitive health information. We protect it with the same standards used by major health systems.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap' }}>
                    <div style={{ opacity: 0.6, fontWeight: 600 }}>HIPAA Compliant</div>
                    <div style={{ opacity: 0.6, fontWeight: 600 }}>FDA Cleared</div>
                    <div style={{ opacity: 0.6, fontWeight: 600 }}>AES-256 Encryption</div>
                    <div style={{ opacity: 0.6, fontWeight: 600 }}>GDPR Ready</div>
                </div>
            </div>
        </section>
    );
};

export default Trust;
