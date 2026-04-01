import React, { useState } from 'react';
import BasicEditor from './components/BasicEditor/BasicEditor';

const App = () => {
  const [sessionActive, setSessionActive] = useState<boolean>(false);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo-container">
          <div className="logo-icon"></div>
          <h1>Vi-Notes</h1>
        </div>
        <div className="status-indicator">
          <span className={`status-dot ${sessionActive ? 'active' : ''}`}></span>
          <span className="status-text">{sessionActive ? 'Monitoring Session Active' : 'Waiting for input...'}</span>
        </div>
      </header>

      <main className="app-main">
        <div className="editor-wrapper">
          <BasicEditor onSessionStart={() => setSessionActive(true)} />
        </div>
      </main>
    </div>
  );
};

export default App;
