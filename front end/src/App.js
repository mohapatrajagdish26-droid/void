import './App.css';
import backgroundImage from './images/backgroundimage.png';
import { html as dashboardHtml } from './component/blob';
import { useState } from 'react';

function App() {
  const [hasStarted, setHasStarted] = useState(false);

  return (
    <div className="App" id="top">
      {hasStarted ? (
        <iframe
          className="dashboard-frame"
          title="VOID dashboard"
          srcDoc={dashboardHtml}
          allow="microphone"
        />
      ) : (
        <main className="launch-screen" style={{ backgroundImage: `url(${backgroundImage})` }}>
          <div className="launch-overlay" />
          <div className="launch-content">
            <p className="launch-kicker">VOID / INTELLIGENCE SYSTEM</p>
            <h1>Think beyond<br /><em>the visible.</em></h1>
            <p className="launch-description">
              Your thoughts. My actions. A quieter interface for sharper focus.
            </p>
            <button className="launch-button" type="button" onClick={() => setHasStarted(true)}>
              <span>Start VOID</span>
              <span className="launch-arrow" aria-hidden="true">↗</span>
            </button>
          </div>
          <span className="launch-index">SYSTEM READY · 01</span>
        </main>
      )}
    </div>
  );
}

export default App;
