"use client";

import { Background, Controls, MiniMap, ReactFlow, type Edge, type Node } from "@xyflow/react";
import { ArrowRight, BookOpen, Boxes, List, Map as MapIcon, Search, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { caseStudies, knowledgeNodes, layerLabels, learningTopics, softwareTools } from "@/content";
import type { KnowledgeLayer } from "@/content";

function connectedIds(id: string) {
  const found = new Set([id]);
  const visit = (current: string) => {
    const node = knowledgeNodes.find((item) => item.id === current);
    if (!node) return;
    [...node.prerequisites, ...node.next].forEach((next) => { if (!found.has(next)) { found.add(next); visit(next); } });
  };
  visit(id);
  return found;
}

export function KnowledgeMap() {
  const [layer, setLayer] = useState<KnowledgeLayer | "all">("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mobileMode, setMobileMode] = useState<"list" | "map">("list");
  const [flowTheme, setFlowTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const updateTheme = () => setFlowTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
    updateTheme();
    window.addEventListener("easyinfra-theme-change", updateTheme);
    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => { window.removeEventListener("easyinfra-theme-change", updateTheme); observer.disconnect(); };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const slug = new URLSearchParams(window.location.search).get("node");
      const selected = slug ? knowledgeNodes.find((item) => item.slug === slug) : undefined;
      if (selected) setSelectedId(selected.id);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const visibleItems = useMemo(() => knowledgeNodes.filter((node) => {
    const matchesLayer = layer === "all" || node.layer === layer;
    const needle = query.trim().toLowerCase();
    return matchesLayer && (!needle || `${node.label} ${node.englishLabel} ${node.summary}`.toLowerCase().includes(needle));
  }), [layer, query]);

  const visibleIds = useMemo(() => new Set(visibleItems.map((node) => node.id)), [visibleItems]);
  const related = selectedId ? connectedIds(selectedId) : null;
  const nodes: Node[] = visibleItems.map((node) => ({
    id: node.id,
    position: node.position,
    data: { label: <div className="flow-node-label"><small>{layerLabels[node.layer].en}</small><strong>{node.label}</strong><span>{node.englishLabel}</span></div> },
    className: "flow-node",
    style: { borderColor: layerLabels[node.layer].color, opacity: related && !related.has(node.id) ? 0.2 : 1 },
  }));
  const edges: Edge[] = knowledgeNodes.flatMap((node) => node.prerequisites.map((source) => ({
    id: `${source}-${node.id}`, source, target: node.id, type: "smoothstep", animated: Boolean(selectedId && related?.has(source) && related?.has(node.id)),
    style: { stroke: selectedId && related?.has(source) && related?.has(node.id) ? (flowTheme === "light" ? "#147c66" : "#72c7a7") : (flowTheme === "light" ? "#9cabb6" : "#52616d"), opacity: visibleIds.has(source) && visibleIds.has(node.id) ? 1 : 0 },
  }))).filter((edge) => visibleIds.has(edge.source) && visibleIds.has(edge.target));

  const selected = knowledgeNodes.find((node) => node.id === selectedId) ?? null;

  return (
    <div className="knowledge-explorer">
      <div className="map-toolbar">
        <label className="map-search"><Search size={16}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索概念…" aria-label="搜索知识节点" /></label>
        <div className="filter-pills"><button className={layer === "all" ? "active" : ""} onClick={() => setLayer("all")}>全部 {knowledgeNodes.length}</button>{Object.entries(layerLabels).map(([key, item]) => <button key={key} className={layer === key ? "active" : ""} onClick={() => setLayer(key as KnowledgeLayer)}><i style={{ background: item.color }}/>{item.zh}</button>)}</div>
        <div className="mobile-map-toggle segmented-control"><button className={mobileMode === "list" ? "active" : ""} onClick={() => setMobileMode("list")}><List size={15}/>列表</button><button className={mobileMode === "map" ? "active" : ""} onClick={() => setMobileMode("map")}><MapIcon size={15}/>图谱</button></div>
      </div>

      <div className={`map-canvas ${mobileMode === "map" ? "mobile-visible" : ""}`}>
        <ReactFlow nodes={nodes} edges={edges} onNodeClick={(_, node) => setSelectedId(node.id)} nodesDraggable={false} nodesConnectable={false} elementsSelectable fitView minZoom={0.25} maxZoom={1.6} colorMode={flowTheme} aria-label="AI Infra 知识关系图">
          <Background color={flowTheme === "light" ? "#c5d0d8" : "#2c3945"} gap={24}/><Controls showInteractive={false}/><MiniMap nodeColor={(node) => String(node.style?.borderColor ?? (flowTheme === "light" ? "#147c66" : "#72c7a7"))} maskColor={flowTheme === "light" ? "rgba(238,242,245,.76)" : "rgba(8,10,12,.78)"}/>
        </ReactFlow>
        <div className="map-legend">拖动空白区域移动 · 滚轮缩放 · 点击节点查看详情</div>
      </div>

      <div className={`map-list ${mobileMode === "list" ? "mobile-visible" : ""}`}>
        {Object.entries(layerLabels).map(([key, item]) => {
          const group = visibleItems.filter((node) => node.layer === key);
          if (!group.length) return null;
          return <section key={key}><header><i style={{ background: item.color }}/><div><span>{item.en}</span><h2>{item.zh}</h2></div><strong>{group.length}</strong></header><div>{group.map((node) => <button key={node.id} onClick={() => setSelectedId(node.id)}><strong>{node.label}</strong><span>{node.englishLabel}</span><p>{node.summary}</p><ArrowRight size={15}/></button>)}</div></section>;
        })}
      </div>

      {selected ? (
        <div className="detail-backdrop" role="presentation" onMouseDown={() => setSelectedId(null)}>
          <aside className="topic-detail knowledge-detail" role="dialog" aria-modal="true" aria-label={`${selected.label} 详情`} onMouseDown={(event) => event.stopPropagation()}>
            <button className="detail-close icon-button" onClick={() => setSelectedId(null)} aria-label="关闭详情"><X size={18}/></button>
            <p className="eyebrow" style={{ color: layerLabels[selected.layer].color }}>{layerLabels[selected.layer].en}</p><h2>{selected.label}</h2><p className="english-title">{selected.englishLabel}</p><p className="detail-lede">{selected.summary}</p>
            <section><h3>为什么重要</h3><p>{selected.why}</p></section>
            <section className="relation-columns"><div><h3>前置知识</h3>{selected.prerequisites.length ? selected.prerequisites.map((id) => <button key={id} onClick={() => setSelectedId(id)}>{knowledgeNodes.find((node) => node.id === id)?.label}<ArrowRight size={13}/></button>) : <span>从这里开始</span>}</div><div><h3>后续知识</h3>{selected.next.length ? selected.next.slice(0, 8).map((id) => <button key={id} onClick={() => setSelectedId(id)}>{knowledgeNodes.find((node) => node.id === id)?.label}<ArrowRight size={13}/></button>) : <span>应用终点</span>}</div></section>
            {selected.resourceIds.length ? <section><h3><BookOpen size={15}/>关联学习</h3><div className="tag-list">{selected.resourceIds.map((id) => { const topic = learningTopics.find((item) => item.id === id); return topic ? <Link key={id} href={`/learn/?topic=${topic.slug}`}>{topic.title}</Link> : null; })}</div></section> : null}
            {selected.toolIds.length ? <section><h3><Boxes size={15}/>相关软件</h3><div className="tag-list">{selected.toolIds.map((id) => { const tool = softwareTools.find((item) => item.id === id); return tool ? <Link key={id} href={`/stack/?tool=${tool.slug}`}>{tool.name}</Link> : null; })}</div></section> : null}
            {selected.caseIds.length ? <section><h3>可执行案例</h3><div className="resource-list">{selected.caseIds.map((id) => { const item = caseStudies.find((entry) => entry.id === id); return item ? <Link key={id} href={`/cases/${item.slug}/`}><div><strong>{item.title}</strong><small>{item.duration} · {item.hardware}</small></div><ArrowRight size={15}/></Link> : null; })}</div></section> : null}
          </aside>
        </div>
      ) : null}
    </div>
  );
}
