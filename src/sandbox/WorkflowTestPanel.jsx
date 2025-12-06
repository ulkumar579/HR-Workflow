import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useStore as useRFStore } from 'reactflow';
import { validateWorkflow } from '../workflow/validation/validateWorkflow.js';
import { setValidationErrors } from '../store/uiSlice.js';
import { simulateWorkflow, clearSimulation } from '../store/simulationSlice.js';
import ExecutionLog from './ExecutionLog.jsx';

function WorkflowTestPanel() {
  const dispatch = useDispatch();
  const simState = useSelector((state) => state.simulation);

  const nodes = useRFStore((state) => state.getNodes());
  const edges = useRFStore((state) => state.edges);

  const runSimulation = () => {
    const { isValid, errors, nodeErrors } = validateWorkflow(nodes, edges);

    dispatch(setValidationErrors(nodeErrors || {}));

    if (!isValid) {
      // simulation still can run, but you can choose to block it.
      alert('Workflow has validation errors. Fix them before simulation.\n\n' + errors.join('\n'));
      return;
    }

    const workflowGraph = { nodes, edges };
    dispatch(simulateWorkflow(workflowGraph));
  };

  const onClear = () => {
    dispatch(clearSimulation());
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
        <button className="button button-primary" type="button" onClick={runSimulation}>
          Run Simulation
        </button>
        <button className="button button-outline" type="button" onClick={onClear}>
          Clear
        </button>
      </div>
      <div style={{ fontSize: 11, color: '#6b7280', marginBottom: 6 }}>
        This will serialize the current graph and send it to a mock <code>/simulate</code> API.
      </div>

      {simState.status === 'loading' && (
        <div style={{ fontSize: 12, marginBottom: 6 }}>Simulating workflow...</div>
      )}
      {simState.error && (
        <div style={{ fontSize: 12, color: '#b91c1c', marginBottom: 6 }}>
          Error: {simState.error}
        </div>
      )}

      <ExecutionLog result={simState.result} />
    </div>
  );
}

export default WorkflowTestPanel;
