import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function InputForm({ onSubmit, isProcessing }) {
    const [text, setText] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim() && !isProcessing) {
            onSubmit(text);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="animate-fade-in" style={{ width: '100%', maxWidth: '600px', margin: '0 auto' }}>
            <div style={{ position: 'relative' }}>
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="For example: I want to plan a surprise birthday party for my best friend next weekend..."
                    disabled={isProcessing}
                    style={{
                        width: '100%',
                        minHeight: '150px',
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '16px',
                        padding: '1.5rem',
                        color: 'var(--text-primary)',
                        fontSize: '1rem',
                        resize: 'vertical',
                        outline: 'none',
                        fontFamily: 'inherit',
                        transition: 'border-color 0.2s',
                        boxSizing: 'border-box' // Fix padding issues
                    }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--accent-gold)'}
                    onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
                <button
                    type="submit"
                    disabled={!text.trim() || isProcessing}
                    style={{
                        backgroundColor: 'var(--accent-gold)',
                        color: '#000',
                        padding: '0.8rem 2rem',
                        borderRadius: '30px',
                        fontWeight: '600',
                        fontSize: '1rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        opacity: (!text.trim() || isProcessing) ? 0.5 : 1,
                        cursor: (!text.trim() || isProcessing) ? 'not-allowed' : 'pointer',
                        transition: 'transform 0.1s ease'
                    }}
                    onMouseDown={(e) => !e.currentTarget.disabled && (e.currentTarget.style.transform = 'scale(0.98)')}
                    onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                >
                    {isProcessing ? 'Processing' : 'Create Plan'}
                    {!isProcessing && <ArrowRight size={18} />}
                </button>
            </div>
        </form>
    );
}
