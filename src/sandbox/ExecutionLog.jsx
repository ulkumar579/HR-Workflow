import React from 'react';

function ExecutionLog({ result }) {
  if (!result) return null;
  const { steps, errors } = result;

  return (
    <div>
      {errors && errors.length > 0 && (
        <div style={{ marginBottom: 8, color: '#b91c1c', fontSize: 12 }}>
          <strong>Simulation Errors:</strong>
          <ul>
            {errors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="sim-log">
        {steps && steps.length > 0 ? (
          steps.map((step) => (
            <div key={step.order}>
              #{step.order} [{step.nodeType}] ({step.nodeId}) → {step.status} — {step.message}
            </div>
          ))
        ) : (
          <div>No steps to show.</div>
        )}
      </div>
    </div>
  );
}

export default ExecutionLog;
