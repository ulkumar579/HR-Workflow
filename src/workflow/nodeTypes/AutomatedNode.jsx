import React from "react";
import { Handle, Position } from "reactflow";
import { useSelector } from "react-redux";

function AutomatedNode({ data, id }) {
  const validationErrors = useSelector(
    (state) => state.ui.validationErrors[id] || []
  );
  const hasError = validationErrors.length > 0;
  console.log(hasError);
  
  // const title = data?.config?.title || "Automated Step";
  const baseStyle = {
    padding: "6px 10px",
    borderRadius: "8px",
    border: "1px solid #d1d5db", // subtle border
    background: "#ffffffea", // soft white
    backdropFilter: "blur(6px)",
    color: "#111",
    fontSize: "12px",
    minWidth: "120px",
    boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
  };

  const badgeStyle = {
    display: "inline-block",
    fontSize: "10px",
    padding: "2px 6px",
    borderRadius: "50px",
    background: "#f3f4f6",
    color: "#374151",
    border: "1px solid #e5e7eb",
  };

  return (
    <div style={{ ...baseStyle }}>
      <div style={badgeStyle}>Task</div>
      <div style={{ marginTop: 4, fontWeight: 500 }}>
        {data?.config?.title || "Task"}
      </div>
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

export default AutomatedNode;
