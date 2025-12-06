import React from 'react';
// import { useStore } from 'reactflow';
import useUpdateNodeConfig from './useUpdateNodeConfig.js';

function StartNodeForm({ node }) {
  const updateNodeConfig = useUpdateNodeConfig();

  const config = node.data.config || { title: '', metadata: [] };

  const onChangeTitle = (e) => {
    const value = e.target.value;
    updateNodeConfig(node.id, (prev) => ({ ...prev, title: value }));
  };

  const addMetadataRow = () => {
    updateNodeConfig(node.id, (prev) => ({
      ...prev,
      metadata: [...(prev.metadata || []), { key: '', value: '' }],
    }));
  };

  const updateMetadata = (index, field, value) => {
    updateNodeConfig(node.id, (prev) => {
      const list = [...(prev.metadata || [])];
      list[index] = { ...list[index], [field]: value };
      return { ...prev, metadata: list };
    });
  };

  const removeMetadata = (index) => {
    updateNodeConfig(node.id, (prev) => {
      const list = [...(prev.metadata || [])];
      list.splice(index, 1);
      return { ...prev, metadata: list };
    });
  };

  return (
    <div>
      <div className="field">
        <label>Start Title</label>
        <input value={config.title || ''} onChange={onChangeTitle} placeholder="Onboarding Start" />
      </div>

      <div style={{ marginTop: 8, marginBottom: 4, fontSize: 12, fontWeight: 'bold' }}>
        Optional Metadata
      </div>
      {(config.metadata || []).map((row, idx) => (
        <div
          key={idx}
          style={{ display: 'flex', gap: 4, marginBottom: 4, alignItems: 'center' }}
        >
          <input
            style={{ flex: 1 }}
            placeholder="Key"
            value={row.key}
            onChange={(e) => updateMetadata(idx, 'key', e.target.value)}
          />
          <input
            style={{ flex: 1 }}
            placeholder="Value"
            value={row.value}
            onChange={(e) => updateMetadata(idx, 'value', e.target.value)}
          />
          <button
            className="button button-outline"
            type="button"
            onClick={() => removeMetadata(idx)}
          >
            x
          </button>
        </div>
      ))}
      <button className="button button-outline" type="button" onClick={addMetadataRow}>
        + Add Metadata
      </button>
    </div>
  );
}

export default StartNodeForm;
