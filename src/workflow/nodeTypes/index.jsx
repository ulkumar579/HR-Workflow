import StartNode from './StartNode.jsx';
import TaskNode from './TaskNode.jsx';
import ApprovalNode from './ApprovalNode.jsx';
import AutomatedNode from './AutomatedNode.jsx';
import EndNode from './EndNode.jsx';

export const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode,
};
