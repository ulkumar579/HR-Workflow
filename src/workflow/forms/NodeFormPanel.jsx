import React from 'react';
import { useSelector } from 'react-redux';
import { useStore } from 'reactflow';
import StartNodeForm from './StartNodeForm.jsx';
import TaskNodeForm from './TaskNodeForm.jsx';
import ApprovalNodeForm from './ApprovalNodeForm.jsx';
import AutomatedNodeForm from './AutomatedNodeForm.jsx';
import EndNodeForm from './EndNodeForm.jsx';

function NodeFormPanel() {
  const selectedNodeId = useSelector((state) => state.ui.selectedNodeId);

  const node = useStore(
    (state) => state.getNodes()?.find((n) => n.id === selectedNodeId),
    (a, b) => a === b
  );

  if (!selectedNodeId || !node) {
    return <div style={{ fontSize: 13, color: '#6b7280' }}>Select a node to configure it.</div>;
  }

  const type = node.type;

  if (type === 'start') return <StartNodeForm node={node} />;
  if (type === 'task') return <TaskNodeForm node={node} />;
  if (type === 'approval') return <ApprovalNodeForm node={node} />;
  if (type === 'automated') return <AutomatedNodeForm node={node} />;
  if (type === 'end') return <EndNodeForm node={node} />;

  return <div>Unknown node type: {type}</div>;
}

export default NodeFormPanel;
