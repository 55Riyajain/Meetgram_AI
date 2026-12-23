import { createRoot } from 'react-dom/client';
import './status.css';

// This entry point serves the status page until the original app is restored.
function TemporaryHome() {
  return (
    <div className="page">
      <header className="site-header">Meet Gram AI</header>
      <main className="status">
        <div className="status-message">
          <h1>The workspace is temporarily unavailable.</h1>
          <p>
            If you already have access to the original project, you can still
            open it in Google AI Studio.
          </p>
          <a href="https://ai.studio/apps/4e679021-0e74-4346-8c3b-4a4dc928856a">
            Open in Google AI Studio <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="status-art" aria-hidden="true" />
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<TemporaryHome />);
