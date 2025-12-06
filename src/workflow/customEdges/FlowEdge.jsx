import React from 'react';
import { BaseEdge, getBezierPath } from 'reactflow';

function FlowEdge({ id, sourceX, sourceY, targetX, targetY, style = {}, markerEnd }) {
  const [path] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
  });

  return (
    <>
      <BaseEdge id={id} path={path} markerEnd={markerEnd} style={{
        stroke: "#9ca3af",
        strokeWidth: 2,
        strokeDasharray: "5 5",
        animation: "flow 1.5s linear infinite",
        ...style
      }} />
    </>
  );
}

export default FlowEdge;
