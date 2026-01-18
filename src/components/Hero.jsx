import { Component } from 'react';
import { Sparkles } from 'lucide-react';

export default function Hero() {
    return (
        <div className="hero-section animate-fade-in" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="flex-center" style={{ marginBottom: '1rem' }}>
                <Sparkles color="#FFD700" size={32} />
            </div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>
                Golden <span className="text-gold">Planner</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '500px', margin: '0 auto' }}>
                Turn your chaotic thoughts into clear, actionable plans.
                <br />
                Just type what's on your mind, and let us do the rest.
            </p>
        </div>
    );
}
