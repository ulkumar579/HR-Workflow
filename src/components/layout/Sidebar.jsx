import React from 'react';

const nodeTypes = [
  { type: 'start', label: 'Start Node' },
  { type: 'task', label: 'Task Node' },
  { type: 'approval', label: 'Approval Node' },
  { type: 'automated', label: 'Automated Step Node' },
  { type: 'end', label: 'End Node' },
];

function Sidebar() {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="app-sidebar">
      <h3>Node Palette</h3>
      {nodeTypes.map((n) => (
        <div
          key={n.type}
          className="sidebar-node-item"
          draggable
          onDragStart={(event) => onDragStart(event, n.type)}
        >
          {n.label}
        </div>
      ))}
    </aside>
  );
}

export default Sidebar;
