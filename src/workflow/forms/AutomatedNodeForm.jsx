import React, { useEffect, useState } from 'react';
import useUpdateNodeConfig from './useUpdateNodeConfig.js';
import { getAutomationsApi } from '../../api/mockApi.js';

function AutomatedNodeForm({ node }) {
  const updateNodeConfig = useUpdateNodeConfig();
  const config = node.data.config || {};
  const [automations, setAutomations] = useState([]);

  useEffect(() => {
    getAutomationsApi().then(setAutomations);
  }, []);

  const updateField = (field, value) => {
    updateNodeConfig(node.id, (prev) => ({ ...prev, [field]: value }));
  };

  const onChangeAutomation = (e) => {
    const automationId = e.target.value;
    updateField('automationId', automationId);
    // Reset params when changing action
    // updateField('params', "hello");
  };

  const selectedAutomation = automations.find((a) => a.id === config.automationId);

  const onParamChange = (paramName, value) => {
    updateNodeConfig(node.id, (prev) => ({
      ...prev,
      params: { ...(prev.params || {}), [paramName]: value },
    }));
  };

  return (
    <div>
      <div className="field">
        <label>Title</label>
        <input
          value={config.title || ''}
          onChange={(e) => updateField('title', e.target.value)}
          placeholder="Send welcome email"
        />
      </div>

      <div className="field">
        <label>Action</label>
        <select value={config.automationId || ''} onChange={onChangeAutomation}>
          <option value="">Select action...</option>
          {automations.map((a) => (
            <option key={a.id} value={a.id}>
              {a.label}
            </option>
          ))}
        </select>
      </div>

      {selectedAutomation && (
        <>
          <div style={{ marginTop: 8, fontWeight: 'bold', fontSize: 12 }}>Parameters</div>
          {selectedAutomation.params.map((paramName) => (
            <div className="field" key={paramName}>
              <label>{paramName}</label>
              <input
                value={(config.params && config.params[paramName]) || ''}
                onChange={(e) => onParamChange(paramName, e.target.value)}
              />
            </div>
          ))}
        </>
      )}
    </div>
  );
}

export default AutomatedNodeForm;
