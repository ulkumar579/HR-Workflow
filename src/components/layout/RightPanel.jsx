import React from 'react';
import NodeFormPanel from '../../workflow/forms/NodeFormPanel.jsx';
import WorkflowTestPanel from '../../sandbox/WorkflowTestPanel.jsx';

function RightPanel() {
  return (
    <aside className="app-right-panel">
      <div className="right-panel-section">
        <strong>Node Configuration</strong>
      </div>
      <div className="right-panel-body">
        <NodeFormPanel />
      </div>
      <div className="right-panel-section">
        <strong>Workflow Sandbox</strong>
      </div>
      <div className="right-panel-body">
        <WorkflowTestPanel />
      </div>
    </aside>
  );
}

export default RightPanel;
