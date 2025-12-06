import React, { useCallback, useRef, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  useEdgesState,
  useNodesState,
  useReactFlow,
} from "reactflow";

import "reactflow/dist/style.css";

import { useDispatch } from "react-redux";
import { setSelectedNodeId } from "../store/uiSlice.js";

import { nodeTypes } from "./nodeTypes/index.jsx";

// Custom Edges
import FlowEdge from "./customEdges/FlowEdge.jsx";
import DeleteEdge from "./customEdges/DeleteEdge.jsx";

// Initial states
const initialNodes = [];
const initialEdges = [];

function WorkflowCanvas() {
  const dispatch = useDispatch();
  const reactFlowWrapper = useRef(null);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const { setEdges: rfSetEdges } = useReactFlow(); // needed for DeleteEdge

  // REGISTER EDGE TYPES
  const edgeTypes = {
    flow: FlowEdge,
    delete: (props) => <DeleteEdge {...props} setEdges={rfSetEdges} />,
  };

  // Default config for new nodes
  const createDefaultConfig = (type) => {
    switch (type) {
      case "start":
        return { title: "Start", metadata: [] };
      case "task":
        return { title: "Task", description: "", assignee: "", dueDate: "", customFields: [] };
      case "approval":
        return { title: "Approval", approverRole: "Manager", autoApproveThreshold: "" };
      case "automated":
        return { title: "Automated Step", automationId: "", params: {} };
      case "end":
        return { message: "Completed", showSummary: true };
      default:
        return {};
    }
  };

  // When connecting nodes → use animated flow edge
  const onConnect = useCallback(
    (params) =>
      setEdges((eds) =>
        addEdge(
          {
            ...params,
            type: "flow", // <-- animated flowing edge
            animated: true,
          },
          eds
        )
      ),
    [setEdges]
  );

  const onInit = (instance) => {
    setReactFlowInstance(instance);
  };

  // Dragging from sidebar
  const onDragOver = (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  };

  const onDrop = (event) => {
    event.preventDefault();

    const type = event.dataTransfer.getData("application/reactflow");
    if (!type || !reactFlowInstance) return;

    const bounds = reactFlowWrapper.current.getBoundingClientRect();
    const position = reactFlowInstance.project({
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    });

    const newNode = {
      id: `${type}-${Date.now()}-${Math.round(Math.random() * 1000)}`,
      type,
      position,
      data: {
        type,
        config: createDefaultConfig(type),
      },
    };

    setNodes((nodes) => [...nodes, newNode]);
  };

  const onNodeClick = (event, node) => {
    dispatch(setSelectedNodeId(node.id));
  };

  const deleteSelected = () => {
    setNodes((nodes) => nodes.filter((n) => !n.selected));
    setEdges((edges) => edges.filter((e) => !e.selected));
    dispatch(setSelectedNodeId(null));
  };

  return (
    <div style={{ width: "100%", height: "100%" }} ref={reactFlowWrapper}>
      <div style={{ padding: 4, background: "#111827", color: "#9ca3af", fontSize: 12 }}>
        <button className="button button-outline" onClick={deleteSelected}>
          Delete Selected
        </button>
        <span style={{ marginLeft: 8, opacity: 0.7 }}>
          Tip: drag nodes from the left, select to configure.
        </span>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onInit={onInit}
        onDrop={onDrop}
        onDragOver={onDragOver}
        fitView
      >
        <Background />
        <MiniMap />
        <Controls />
      </ReactFlow>
    </div>
  );
}

export default WorkflowCanvas;
