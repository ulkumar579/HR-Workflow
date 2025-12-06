import React from 'react';
import { getBezierPath, BaseEdge } from 'reactflow';

function DeleteEdge({ id, sourceX, sourceY, targetX, targetY, markerEnd, setEdges }) {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
  });

  const deleteEdge = () => {
    setEdges((edges) => edges.filter((e) => e.id !== id));
  };

  return (
    <>
      <BaseEdge path={edgePath} markerEnd={markerEnd} style={{
        stroke: "#9ca3af",
        strokeWidth: 2,
      }} />

      <foreignObject
        width={24}
        height={24}
        x={labelX - 12}
        y={labelY - 12}
        style={{ overflow: "visible" }}
      >
        <button
          onClick={deleteEdge}
          style={{
            width: 20,
            height: 20,
            borderRadius: "50%",
            border: "1px solid #ccc",
            background: "#fff",
            fontSize: "10px",
            cursor: "pointer",
            boxShadow: "0 1px 2px rgba(0,0,0,0.15)",
          }}
        >
          ×
        </button>
      </foreignObject>
    </>
  );
}

export default DeleteEdge;
