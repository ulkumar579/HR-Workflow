// Basic structural validation: start node, connectivity, simple field checks

export function validateWorkflow(nodes, edges) {
  const errors = [];
  const nodeErrors = {};

  const getNodeErrors = (id) => {
    if (!nodeErrors[id]) nodeErrors[id] = [];
    return nodeErrors[id];
  };

  const startNodes = nodes?.filter((n) => n.type === 'start');
  if (startNodes?.length === 0) {
    errors.push('Workflow must have exactly one Start node.');
  } else if (startNodes?.length > 1) {
    errors.push('Workflow must have only one Start node.');
    startNodes?.forEach((n) => getNodeErrors(n.id).push('Multiple Start nodes present.'));
  }

  // Ensure Start has no incoming edges
  edges?.forEach((e) => {
    const targetNode = nodes?.find((n) => n.id === e.target);
    if (targetNode && targetNode.type === 'start') {
      getNodeErrors(targetNode.id).push('Start node cannot have incoming edges.');
      errors.push('Start node has incoming edges.');
    }
  });

  // Required fields per type
  nodes.forEach((node) => {
    const cfg = (node.data && node.data.config) || {};
    if (node.type === 'task') {
      if (!cfg.title || !cfg.title.trim()) {
        getNodeErrors(node.id).push('Task title is required.');
      }
    }
    if (node.type === 'automated') {
      if (!cfg.automationId) {
        getNodeErrors(node.id).push('Automation action is required.');
      }
    }
  });

  // Simple reachability from start
  if (startNodes.length === 1 && nodes.length > 1) {
    const startId = startNodes[0].id;
    const adjacency = {};
    edges.forEach((e) => {
      if (!adjacency[e.source]) adjacency[e.source] = [];
      adjacency[e.source].push(e.target);
    });

    const visited = new Set();
    const dfs = (id) => {
      if (visited.has(id)) return;
      visited.add(id);
      (adjacency[id] || []).forEach(dfs);
    };
    dfs(startId);

    nodes.forEach((n) => {
      if (!visited.has(n.id)) {
        getNodeErrors(n.id).push('Node is not reachable from Start.');
      }
    });
  }

  // simple cycle detection (DFS)
  const adjacency2 = {};
  edges.forEach((e) => {
    if (!adjacency2[e.source]) adjacency2[e.source] = [];
    adjacency2[e.source].push(e.target);
  });

  const tempMark = new Set();
  const permMark = new Set();
  let hasCycle = false;

  const visit = (id) => {
    if (permMark.has(id) || hasCycle) return;
    if (tempMark.has(id)) {
      hasCycle = true;
      return;
    }
    tempMark.add(id);
    (adjacency2[id] || []).forEach(visit);
    tempMark.delete(id);
    permMark.add(id);
  };

  nodes.forEach((n) => visit(n.id));

  if (hasCycle) {
    errors.push('Workflow contains cycles (loops are not allowed in this prototype).');
  }

  const isValid = errors.length === 0 && Object.values(nodeErrors).every((arr) => arr.length === 0);

  return { isValid, errors, nodeErrors };
}
