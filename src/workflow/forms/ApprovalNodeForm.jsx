import React from 'react';
import useUpdateNodeConfig from './useUpdateNodeConfig.js';

function ApprovalNodeForm({ node }) {
  const updateNodeConfig = useUpdateNodeConfig();
  const config = node.data.config || {};

  const updateField = (field, value) => {
    updateNodeConfig(node.id, (prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div>
      <div className="field">
        <label>Title</label>
        <input
          value={config.title || ''}
          onChange={(e) => updateField('title', e.target.value)}
          placeholder="Manager Approval"
        />
      </div>
      <div className="field">
        <label>Approver Role</label>
        <select
          value={config.approverRole || 'Manager'}
          onChange={(e) => updateField('approverRole', e.target.value)}
        >
          <option value="Manager">Manager</option>
          <option value="HRBP">HRBP</option>
          <option value="Director">Director</option>
          <option value="Custom">Custom</option>
        </select>
      </div>
      {config.approverRole === 'Custom' && (
        <div className="field">
          <label>Custom Role</label>
          <input
            value={config.customRole || ''}
            onChange={(e) => updateField('customRole', e.target.value)}
          />
        </div>
      )}
      <div className="field">
        <label>Auto-approve Threshold (e.g. days, amount)</label>
        <input
          type="number"
          value={config.autoApproveThreshold || ''}
          onChange={(e) => updateField('autoApproveThreshold', e.target.value)}
          placeholder="0"
        />
      </div>
    </div>
  );
}

export default ApprovalNodeForm;
