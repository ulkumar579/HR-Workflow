import React from 'react';
import useUpdateNodeConfig from './useUpdateNodeConfig.js';

function TaskNodeForm({ node }) {
  const updateNodeConfig = useUpdateNodeConfig();
  const config = node.data.config || {};

  const updateField = (field, value) => {
    updateNodeConfig(node.id, (prev) => ({ ...prev, [field]: value }));
  };

  const addCustomField = () => {
    updateNodeConfig(node.id, (prev) => ({
      ...prev,
      customFields: [...(prev.customFields || []), { key: '', value: '' }],
    }));
  };

  const updateCustomField = (index, field, value) => {
    updateNodeConfig(node.id, (prev) => {
      const list = [...(prev.customFields || [])];
      list[index] = { ...list[index], [field]: value };
      return { ...prev, customFields: list };
    });
  };

  const removeCustomField = (index) => {
    updateNodeConfig(node.id, (prev) => {
      const list = [...(prev.customFields || [])];
      list.splice(index, 1);
      return { ...prev, customFields: list };
    });
  };

  return (
    <div>
      <div className="field">
        <label>Title *</label>
        <input
          value={config.title || ''}
          onChange={(e) => updateField('title', e.target.value)}
          placeholder="Collect documents"
        />
      </div>
      <div className="field">
        <label>Description</label>
        <textarea
          rows={3}
          value={config.description || ''}
          onChange={(e) => updateField('description', e.target.value)}
        />
      </div>
      <div className="field">
        <label>Assignee</label>
        <input
          value={config.assignee || ''}
          onChange={(e) => updateField('assignee', e.target.value)}
        />
      </div>
      <div className="field">
        <label>Due Date</label>
        <input
          type="text"
          value={config.dueDate || ''}
          onChange={(e) => updateField('dueDate', e.target.value)}
          placeholder="YYYY-MM-DD"
        />
      </div>

      <div style={{ marginTop: 8, fontSize: 12, fontWeight: 'bold' }}>Custom Fields</div>
      {(config.customFields || []).map((row, idx) => (
        <div
          key={idx}
          style={{ display: 'flex', gap: 4, marginBottom: 4, alignItems: 'center' }}
        >
          <input
            style={{ flex: 1 }}
            placeholder="Key"
            value={row.key}
            onChange={(e) => updateCustomField(idx, 'key', e.target.value)}
          />
          <input
            style={{ flex: 1 }}
            placeholder="Value"
            value={row.value}
            onChange={(e) => updateCustomField(idx, 'value', e.target.value)}
          />
          <button
            className="button button-outline"
            type="button"
            onClick={() => removeCustomField(idx)}
          >
            x
          </button>
        </div>
      ))}
      <button className="button button-outline" type="button" onClick={addCustomField}>
        + Add Field
      </button>
    </div>
  );
}

export default TaskNodeForm;
