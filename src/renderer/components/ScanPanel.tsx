import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [projectKey, setProjectKey] = useState('my-project');
  const [projectName, setProjectName] = useState('My Project');
  const [sources, setSources] = useState('.');
  const [exclusions, setExclusions] = useState('node_modules,dist,build');
  const [serverUrl, setServerUrl] = useState('http://localhost:9000');
  const [token, setToken] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        projectKey,
        projectName: projectName || undefined,
        sources: sources || undefined,
        exclusions: exclusions ? exclusions.split(',').map(e => e.trim()) : undefined,
        serverUrl: serverUrl || undefined,
        token: token || undefined
      });
    }
  };

  return (
    <div className="scan-panel glass-panel">
      <h2 className="panel-title">SonarQube Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Project Key</label>
          <input type="text" value={projectKey} onChange={(e) => setProjectKey(e.target.value)} placeholder="my-project" className="glass-input neon-input" disabled={isScanning} required />
        </div>
        <div className="form-group">
          <label className="form-label">Project Name</label>
          <input type="text" value={projectName} onChange={(e) => setProjectName(e.target.value)} placeholder="My Project" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Sources</label>
          <input type="text" value={sources} onChange={(e) => setSources(e.target.value)} placeholder="." className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Exclusions (comma-separated)</label>
          <input type="text" value={exclusions} onChange={(e) => setExclusions(e.target.value)} placeholder="node_modules,dist,build" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Server URL</label>
          <input type="text" value={serverUrl} onChange={(e) => setServerUrl(e.target.value)} placeholder="http://localhost:9000" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Token (optional)</label>
          <input type="password" value={token} onChange={(e) => setToken(e.target.value)} placeholder="authentication token" className="glass-input neon-input" disabled={isScanning} />
        </div>
        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button type="submit" className={`scan-button neon-button ${isScanning ? 'pulsing' : ''}`}>
          {isScanning ? 'Stop Scan' : 'Start SonarQube Scan'}
        </button>
      </form>
    </div>
  );
};
