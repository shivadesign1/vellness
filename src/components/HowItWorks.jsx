import React from 'react';

const Step = ({ number, title, text }) => (
    <div style={{ flex: 1, minWidth: '250px', padding: '2rem' }}>
        <div style={{
            fontSize: '4rem',
            fontWeight: 700,
            color: 'var(--color-bg-secondary)',
            lineHeight: 1,
            marginBottom: '1rem'
        }}>
            {number}
        </div>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--color-text-main)' }}>{title}</h3>
        <p style={{ color: 'var(--color-text-muted)' }}>{text}</p>
    </div>
);

const HowItWorks = () => {
    return (
        <section className="section" style={{ backgroundColor: 'var(--color-white)' }}>
            <div className="container">
                <div className="text-center" style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Clinical precision, simplified.</h2>
                    <p className="text-muted" style={{ fontSize: '1.2rem' }}>Engineered to eliminate human error and ensure hospital-grade fidelity.</p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', marginTop: '3rem' }}>
                    <Step
                        number="01"
                        title="Secure the Vest"
                        text="The 12-lead sensor array is integrated into a unified sash, ensuring exact anatomical positioning without adhesive electrodes."
                    />
                    <Step
                        number="02"
                        title="Complete Capture"
                        text="Initiate recording. The system performs impedance checks and captures a full diagnostic 12-lead ECG in 60 seconds."
                    />
                    <Step
                        number="03"
                        title="Diagnostic Report"
                        text="Data is instantly processed for clinical review. Generate a comprehensive PDF report for your cardiologist immediately."
                    />
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
