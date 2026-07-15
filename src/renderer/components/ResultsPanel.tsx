import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel glass-panel">
        <h2 className="panel-title">Scan Results</h2>
        <div className="empty-state">
          <div className="empty-icon">🛡️</div>
          <h3>No Results Yet</h3>
          <p>Start a SonarQube scan to discover code quality and security issues.</p>
        </div>
      </div>
    );
  }

  const issuesByType = result.issues?.reduce((acc: any, i: any) => {
    acc[i.type] = (acc[i.type] || 0) + 1;
    return acc;
  }, {}) || {};

  const issuesBySeverity = result.issues?.reduce((acc: any, i: any) => {
    acc[i.severity] = (acc[i.severity] || 0) + 1;
    return acc;
  }, {}) || {};

  return (
    <div className="results-panel glass-panel">
      <h2 className="panel-title">Scan Results</h2>
      <div className="results-summary">
        <div className="summary-item">
          <strong>Status:</strong> <span className={`status-${result.status}`}>{result.status}</span>
        </div>
        {result.duration && (
          <div className="summary-item">
            <strong>Duration:</strong> {result.duration} seconds
          </div>
        )}
        {result.metrics && (
          <>
            <div className="summary-item">
              <strong>Files:</strong> {result.metrics.files} | <strong>Lines:</strong> {result.metrics.lines}
            </div>
            <div className="summary-item">
              <strong>Bugs:</strong> {result.metrics.bugs} | 
              <strong> Vulnerabilities:</strong> {result.metrics.vulnerabilities} | 
              <strong> Code Smells:</strong> {result.metrics.codeSmells}
            </div>
            {result.metrics.coverage !== undefined && (
              <div className="summary-item">
                <strong>Coverage:</strong> {result.metrics.coverage.toFixed(1)}%
              </div>
            )}
            {result.metrics.technicalDebt && (
              <div className="summary-item">
                <strong>Technical Debt:</strong> {result.metrics.technicalDebt}
              </div>
            )}
          </>
        )}
        {result.issues && (
          <div className="summary-item">
            <strong>Total Issues:</strong> {result.issues.length}
          </div>
        )}
        {Object.keys(issuesByType).length > 0 && (
          <div className="summary-item">
            <strong>By Type:</strong>
            {Object.entries(issuesByType).map(([type, count]: [string, any]) => (
              <span key={type} className={`type-badge ${type}`} style={{ marginLeft: '10px' }}>
                {type}: {count}
              </span>
            ))}
          </div>
        )}
        {Object.keys(issuesBySeverity).length > 0 && (
          <div className="summary-item">
            <strong>By Severity:</strong>
            {Object.entries(issuesBySeverity).map(([sev, count]: [string, any]) => (
              <span key={sev} className={`severity-badge ${sev}`} style={{ marginLeft: '10px' }}>
                {sev}: {count}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="results-content">
        {result.issues && result.issues.length > 0 ? (
          <div className="issues-section">
            <h3 style={{ color: '#00ffff', marginBottom: '15px' }}>Issues</h3>
            <div className="issues-list" style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {result.issues.map((issue: any, index: number) => (
                <div key={index} className={`issue-card glass-card severity-${issue.severity} type-${issue.type}`}>
                  <div className="issue-header">
                    <div className="issue-rule">{issue.rule}</div>
                    <div className={`issue-severity ${issue.severity}`}>{issue.severity.toUpperCase()}</div>
                    <div className={`issue-type ${issue.type}`}>{issue.type.replace(/_/g, ' ').toUpperCase()}</div>
                  </div>
                  <div className="issue-details">
                    <div className="detail-row">
                      <span className="detail-label">File:</span>
                      <span className="detail-value">{issue.file}:{issue.line}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Message:</span>
                      <span className="detail-value">{issue.message}</span>
                    </div>
                    {issue.effort && (
                      <div className="detail-row">
                        <span className="detail-label">Effort:</span>
                        <span className="detail-value">{issue.effort}</span>
                      </div>
                    )}
                    {issue.debt && (
                      <div className="detail-row">
                        <span className="detail-label">Debt:</span>
                        <span className="detail-value">{issue.debt}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">✅</div>
            <h3>No Issues Found</h3>
            <p>No code quality or security issues were detected.</p>
          </div>
        )}
      </div>
    </div>
  );
};
