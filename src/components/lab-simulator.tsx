"use client";

import { AlertTriangle, Gauge, Network, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";

export function LabSimulator() {
  const [ranks, setRanks] = useState(4);
  const [bandwidth, setBandwidth] = useState(100);
  const [latency, setLatency] = useState(20);
  const [fault, setFault] = useState(false);
  const result = useMemo(() => {
    const bytes = 256 * 1024 * 1024;
    const transfer = 2 * ((ranks - 1) / ranks) * bytes / (bandwidth * 1e9 / 8);
    const latencyCost = 2 * (ranks - 1) * latency * 1e-6;
    return (transfer + latencyCost) * 1000;
  }, [ranks, bandwidth, latency]);

  const positions = Array.from({ length: ranks }, (_, index) => {
    const angle = (index / ranks) * Math.PI * 2 - Math.PI / 2;
    return { left: `${50 + Math.cos(angle) * 38}%`, top: `${50 + Math.sin(angle) * 38}%` };
  });

  return (
    <section className="lab-simulator" aria-labelledby="lab-sim-title">
      <div className="lab-sim-visual">
        <div className="sim-heading"><div><p className="eyebrow">BROWSER MODEL · NOT A BENCHMARK</p><h2 id="lab-sim-title">Ring 通信直觉实验</h2></div><span className={fault ? "sim-status fault" : "sim-status"}>{fault ? "RANK LOST" : "MODEL READY"}</span></div>
        <div className={`sim-ring ${fault ? "has-fault" : ""}`}>
          <div className="sim-ring-line" />
          {positions.map((position, index) => <div key={index} className={`sim-node ${fault && index === ranks - 1 ? "fault" : ""}`} style={position}><span>R{index}</span><small>{fault && index === ranks - 1 ? "OFFLINE" : `GPU ${index}`}</small></div>)}
          <div className="sim-center"><Network size={22}/><strong>{ranks} ranks</strong><span>256 MiB tensor</span></div>
        </div>
      </div>
      <div className="lab-sim-controls">
        <div className="control-head"><div><Gauge size={18}/><span>模型参数</span></div><button onClick={() => { setRanks(4); setBandwidth(100); setLatency(20); setFault(false); }}><RotateCcw size={14}/>重置</button></div>
        <label><span>Rank 数量 <strong>{ranks}</strong></span><input type="range" min="2" max="8" step="1" value={ranks} onChange={(event) => { setRanks(Number(event.target.value)); setFault(false); }}/></label>
        <label><span>单链路带宽 <strong>{bandwidth} Gbps</strong></span><input type="range" min="10" max="400" step="10" value={bandwidth} onChange={(event) => setBandwidth(Number(event.target.value))}/></label>
        <label><span>单跳延迟 <strong>{latency} μs</strong></span><input type="range" min="2" max="200" step="2" value={latency} onChange={(event) => setLatency(Number(event.target.value))}/></label>
        <button className={`fault-toggle ${fault ? "active" : ""}`} onClick={() => setFault((value) => !value)}><AlertTriangle size={16}/>{fault ? "恢复故障节点" : "注入一个节点故障"}</button>
        <div className={`model-result ${fault ? "fault" : ""}`}><span>{fault ? "COLLECTIVE ABORTED" : "ESTIMATED LOWER BOUND"}</span><strong>{fault ? "—" : `${result.toFixed(2)} ms`}</strong><small>{fault ? "同步集合通信无法忽略丢失的 Rank。" : "仅包含理想带宽与链路延迟，不代表真机性能。"}</small></div>
      </div>
    </section>
  );
}

