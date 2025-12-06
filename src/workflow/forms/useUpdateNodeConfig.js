import { useReactFlow } from 'reactflow';

function useUpdateNodeConfig() {
  const { setNodes } = useReactFlow();

  const updateNodeConfig = (id, updater) => {
    setNodes((nodes) =>
      nodes.map((n) =>
        n.id === id
          ? {
              ...n,
              data: {
                ...n.data,
                config: updater(n.data.config || {}),
              },
            }
          : n
      )
    );
  };

  return updateNodeConfig;
}

export default useUpdateNodeConfig;
