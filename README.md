# 🌐 HR Workflow Designer — Visual HR Process Builder  
**Vite + React + Redux + React Flow**

A modern, lightweight prototype for visually designing and simulating HR workflows such as onboarding, approvals, document verification, and automated system-driven tasks.  
Built as part of a frontend engineering assignment demonstrating strong UI architecture, React Flow expertise, and workflow logic reasoning.

---

## ✨ Features

### 🧩 1. Drag-and-Drop Workflow Builder
Create workflows visually using a React Flow canvas:

- Start Node  
- Task Node  
- Approval Node  
- Automated Step Node  
- End Node  

Supported interactions:

- Drag nodes from sidebar  
- Connect nodes with animated flowing edges  
- Delete nodes & edges (with mid-edge “×” button)  
- Click node to configure  
- Real-time validation feedback  

---

### ⚙ 2. Configurable Node Forms
Each node type includes custom editable fields:

#### **Start Node**
- Title  
- Metadata (key/value pairs)

#### **Task Node**
- Title  
- Description  
- Assignee  
- Due date  
- Custom fields (dynamic)

#### **Approval Node**
- Approver role (Manager, HRBP, Director, Custom)  
- Auto-approve threshold  
- Custom role input

#### **Automated Step Node**
- Title  
- Select action from mock API  
- Dynamic parameter inputs based on selected action

#### **End Node**
- Completion message  
- Summary toggle  

---

### 🔌 3. Mock API Layer
Simulated backend endpoints:

#### `GET /automations`
Returns a list of automated actions:

```json
[
  { "id": "send_email", "label": "Send Email", "params": ["to", "subject"] },
  { "id": "generate_doc", "label": "Generate Document", "params": ["template", "recipient"] },
  { "id": "create_ticket", "label": "Create Ticket", "params": ["system", "priority"] }
]
