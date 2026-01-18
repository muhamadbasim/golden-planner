import { CheckCircle2, RotateCcw } from 'lucide-react';

export default function Results({ data, onReset }) {
    if (!data) return null;

    return (
        <div className="animate-fade-in" style={{ width: '100%', maxWidth: '800px', margin: '0 auto' }}>

            {/* Summary Card */}
            <div className="card" style={{ marginBottom: '2rem', borderLeft: '4px solid var(--accent-gold)' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
                    {data.title}
                </h2>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>
                    {data.summary}
                </p>
            </div>

            {/* Action Steps */}
            <h3 style={{ marginBottom: '1.5rem', paddingLeft: '0.5rem', fontSize: '1.2rem', color: 'var(--text-primary)' }}>
                Your Action Plan
            </h3>

            <div style={{ display: 'grid', gap: '1rem' }}>
                {data.steps.map((step, index) => (
                    <div
                        key={index}
                        className="card"
                        style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '1rem',
                            backgroundColor: 'var(--bg-tertiary)',
                            padding: '1.2rem'
                        }}
                    >
                        <div style={{ minWidth: '24px', paddingTop: '2px' }}>
                            <div style={{
                                width: '24px',
                                height: '24px',
                                borderRadius: '50%',
                                backgroundColor: 'rgba(255, 215, 0, 0.15)',
                                color: 'var(--accent-gold)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.85rem',
                                fontWeight: 'bold'
                            }}>
                                {index + 1}
                            </div>
                        </div>
                        <div>
                            <p style={{ margin: 0, color: 'var(--text-primary)', fontSize: '1.05rem' }}>{step.action}</p>
                            {step.tip && <p style={{ margin: '0.5rem 0 0 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>💡 {step.tip}</p>}
                        </div>
                    </div>
                ))}
            </div>

            {/* Restart Button */}
            <div className="flex-center" style={{ marginTop: '3rem', marginBottom: '3rem' }}>
                <button
                    onClick={onReset}
                    style={{
                        backgroundColor: 'transparent',
                        color: 'var(--text-secondary)',
                        border: '1px solid var(--border-color)',
                        padding: '0.8rem 1.5rem',
                        borderRadius: '30px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        transition: 'all 0.2s'
                    }}
                    onMouseOver={(e) => {
                        e.currentTarget.style.borderColor = 'var(--text-primary)';
                        e.currentTarget.style.color = 'var(--text-primary)';
                    }}
                    onMouseOut={(e) => {
                        e.currentTarget.style.borderColor = 'var(--border-color)';
                        e.currentTarget.style.color = 'var(--text-secondary)';
                    }}
                >
                    <RotateCcw size={16} />
                    Start New Plan
                </button>
            </div>

        </div>
    );
}
