// Local mock "API" with Promises and timeouts

const AUTOMATIONS = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'create_ticket', label: 'Create Ticket', params: ['system', 'priority'] },
];

export function getAutomationsApi() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(AUTOMATIONS);
    }, 200);
  });
}

// simple simulation that walks nodes in id order and mocks status
export function simulateWorkflowApi(workflowGraph) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const { nodes, edges } = workflowGraph || { nodes: [], edges: [] };
        console.log(edges);
        
      const steps = nodes.map((node, index) => ({
        order: index + 1,
        nodeId: node.id,
        nodeType: node.type,
        status: 'success',
        message: `Executed ${node.type} node "${(node.data && node.data.config && (node.data.config.title || node.data.config.message)) || node.id}"`,
      }));

      resolve({
        steps,
        errors: [],
      });
    }, 600);
  });
}
