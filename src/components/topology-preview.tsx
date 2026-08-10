const nodes = [
  { label: "GPU 0", className: "node-a" }, { label: "GPU 1", className: "node-b" },
  { label: "GPU 2", className: "node-c" }, { label: "GPU 3", className: "node-d" },
];

export function TopologyPreview({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`topology-preview ${compact ? "compact" : ""}`} aria-label="四个 GPU 节点组成的 Ring 拓扑示意图">
      <div className="topology-ring" aria-hidden="true"><span /><span /><span /><span /></div>
      {nodes.map((node, index) => <div key={node.label} className={`topology-node ${node.className}`}><small>0{index}</small><strong>{node.label}</strong><span>{index % 2 ? "48 GB/s" : "64 GB/s"}</span></div>)}
      <div className="topology-center"><span>ALLREDUCE</span><strong>4 ranks</strong><small>ring / 2 phases</small></div>
    </div>
  );
}

