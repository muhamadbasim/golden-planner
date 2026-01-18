import { useState } from 'react';
import Hero from './components/Hero';
import InputForm from './components/InputForm';
import Loader from './components/Loader';
import Results from './components/Results';
import { simulateAIProcessing } from './utils/aiSimulator';

function App() {
  const [status, setStatus] = useState('idle'); // idle, processing, results
  const [results, setResults] = useState(null);

  const handleGenerate = async (text) => {
    setStatus('processing');
    try {
      const data = await simulateAIProcessing(text);
      setResults(data);
      setStatus('results');
    } catch (error) {
      console.error("Error generating plan:", error);
      setStatus('idle');
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setResults(null);
  };

  return (
    <div className="container">
      {status === 'idle' && (
        <>
          <Hero />
          <InputForm onSubmit={handleGenerate} isProcessing={false} />
        </>
      )}

      {status === 'processing' && (
        <Loader />
      )}

      {status === 'results' && (
        <Results data={results} onReset={handleReset} />
      )}

      <footer style={{
        marginTop: 'auto',
        paddingTop: '3rem',
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: '0.8rem',
        paddingBottom: '1rem'
      }}>
        <p>© 2026 Golden Planner. Designed for simplicity.</p>
      </footer>
    </div>
  );
}

export default App;
