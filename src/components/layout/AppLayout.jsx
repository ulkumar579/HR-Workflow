import React from 'react';
import Header from './Header.jsx';
import Sidebar from './Sidebar.jsx';
import RightPanel from './RightPanel.jsx';
import WorkflowCanvas from '../../workflow/WorkflowCanvas.jsx';
import { ReactFlowProvider } from 'reactflow';

function AppLayout() {
  return (
    <div className="app-root">
      <Header />

      <ReactFlowProvider>
        <main className="app-main">
          <Sidebar />
          <div className="app-canvas-wrapper">
            <WorkflowCanvas />
          </div>
          <RightPanel />
        </main>
      </ReactFlowProvider>
    </div>
  );
}

export default AppLayout;
