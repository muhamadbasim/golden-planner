import { Loader2 } from 'lucide-react';

export default function Loader() {
    return (
        <div className="flex-center" style={{ flexDirection: 'column', padding: '3rem', minHeight: '300px' }}>
            <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
            <Loader2
                color="#FFD700"
                size={48}
                style={{ animation: 'spin 1s linear infinite', marginBottom: '1.5rem' }}
            />
            <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)' }}>Analyzing your request...</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Crafting your golden plan</p>
        </div>
    );
}
