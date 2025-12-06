import React from 'react';
import useUpdateNodeConfig from './useUpdateNodeConfig.js';

function EndNodeForm({ node }) {
  const updateNodeConfig = useUpdateNodeConfig();
  const config = node.data.config || {};

  const updateField = (field, value) => {
    updateNodeConfig(node.id, (prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div>
      <div className="field">
        <label>End Message</label>
        <input
          value={config.message || ''}
          onChange={(e) => updateField('message', e.target.value)}
          placeholder="Onboarding completed"
        />
      </div>
      <div className="field">
        <label>
          <input
            type="checkbox"
            checked={config.showSummary !== false}
            onChange={(e) => updateField('showSummary', e.target.checked)}
          />{' '}
          Show Summary at Completion
        </label>
      </div>
    </div>
  );
}

export default EndNodeForm;
