import React from 'react';

const BenefitCard = ({ title, description }) => (
    <div style={{
        backgroundColor: 'var(--color-bg-primary)',
        padding: '2rem',
        borderRadius: '1rem',
        border: '1px solid rgba(0,0,0,0.03)'
    }}>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--color-text-main)' }}>{title}</h3>
        <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.6 }}>{description}</p>
    </div>
);

const Benefits = () => {
    return (
        <section className="section" style={{ backgroundColor: '#fff' }}>
            <div className="container">
                <h2 className="text-center" style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>The Standard of Care, Reimagined.</h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    <BenefitCard
                        title="Gold-Standard Accuracy"
                        description="Our 12-lead capability detects arrhythmias that single-lead wearables miss, providing a complete clinical picture."
                    />
                    <BenefitCard
                        title="Biocompatible Ergonomics"
                        description="Patented dry-sensor fabric technology eliminates skin irritation and preparation. Designed for long-term patient compliance."
                    />
                    <BenefitCard
                        title="Secure Clinical Reporting"
                        description="Generate comprehensive PDF reports formatted for immediate cardiologist review. Data is encrypted at rest and in transit."
                    />
                    <BenefitCard
                        title="Guided Placement"
                        description="The fixed-array vest ensures consistent electrode positioning every time, removing inter-operator variability."
                    />
                </div>
            </div>
        </section>
    );
};

export default Benefits;
