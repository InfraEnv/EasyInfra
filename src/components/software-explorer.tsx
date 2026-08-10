"use client";

import { ArrowUpRight, BookOpen, GitFork, Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { BrandIcon } from "./brand-icon";
import { difficultyLabels, ecosystemLabels, softwareCategoryLabels, softwareTools, statusLabels } from "@/content";
import type { Difficulty, SoftwareCategory, SoftwareEcosystem, SoftwareStatus, SoftwareTool } from "@/content";

export function SoftwareExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<SoftwareCategory | "all">("all");
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");
  const [ecosystem, setEcosystem] = useState<SoftwareEcosystem | "all">("all");
  const [status, setStatus] = useState<SoftwareStatus | "all">("all");
  const [selected, setSelected] = useState<SoftwareTool | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const slug = new URLSearchParams(window.location.search).get("tool");
      if (slug) setSelected(softwareTools.find((item) => item.slug === slug) ?? null);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const visible = useMemo(() => softwareTools.filter((tool) => {
    const needle = query.trim().toLowerCase();
    return (!needle || `${tool.name} ${tool.summary} ${tool.useCase}`.toLowerCase().includes(needle))
      && (category === "all" || tool.category === category)
      && (difficulty === "all" || tool.difficulty === difficulty)
      && (ecosystem === "all" || tool.ecosystems.includes(ecosystem))
      && (status === "all" || tool.status === status);
  }), [query, category, difficulty, ecosystem, status]);

  return (
    <div className="software-explorer">
      <div className="stack-toolbar">
        <label className="map-search"><Search size={16}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索软件或用途…" aria-label="搜索软件" /></label>
        <div className="select-row">
          <label>类别<select value={category} onChange={(event) => setCategory(event.target.value as SoftwareCategory | "all")}><option value="all">全部类别</option>{Object.entries(softwareCategoryLabels).map(([key, value]) => <option value={key} key={key}>{value}</option>)}</select></label>
          <label>难度<select value={difficulty} onChange={(event) => setDifficulty(event.target.value as Difficulty | "all")}><option value="all">全部难度</option>{Object.entries(difficultyLabels).map(([key, value]) => <option value={key} key={key}>{value}</option>)}</select></label>
          <label>生态<select value={ecosystem} onChange={(event) => setEcosystem(event.target.value as SoftwareEcosystem | "all")}><option value="all">全部生态</option>{Object.entries(ecosystemLabels).map(([key, value]) => <option value={key} key={key}>{value}</option>)}</select></label>
          <label>状态<select value={status} onChange={(event) => setStatus(event.target.value as SoftwareStatus | "all")}><option value="all">全部状态</option>{Object.entries(statusLabels).map(([key, value]) => <option value={key} key={key}>{value}</option>)}</select></label>
        </div>
        <div className="result-count"><span>{visible.length}</span> / {softwareTools.length} tools</div>
      </div>

      <div className="software-grid">
        {visible.map((tool, index) => (
          <button className="software-card" key={tool.slug} onClick={() => setSelected(tool)}>
            <div className="software-card-head"><div className="software-logo"><BrandIcon slug={tool.iconSlug} name={tool.name} color={tool.brandColor}/></div><div><span>{String(index + 1).padStart(2, "0")} · {softwareCategoryLabels[tool.category]}</span><h2>{tool.name}</h2></div><i className={`status status-${tool.status}`}>{statusLabels[tool.status]}</i></div>
            <p>{tool.summary}</p><strong>{tool.useCase}</strong>
            <div className="software-tags"><span>{difficultyLabels[tool.difficulty]}</span>{tool.ecosystems.slice(0, 2).map((item) => <span key={item}>{ecosystemLabels[item]}</span>)}</div>
          </button>
        ))}
      </div>

      {selected ? (
        <div className="detail-backdrop" role="presentation" onMouseDown={() => setSelected(null)}>
          <aside className="topic-detail software-detail" role="dialog" aria-modal="true" aria-label={`${selected.name} 详情`} onMouseDown={(event) => event.stopPropagation()}>
            <button className="detail-close icon-button" onClick={() => setSelected(null)} aria-label="关闭详情"><X size={18}/></button>
            <div className="software-detail-title"><div className="software-logo large"><BrandIcon slug={selected.iconSlug} name={selected.name} color={selected.brandColor}/></div><div><p className="eyebrow">{softwareCategoryLabels[selected.category]}</p><h2>{selected.name}</h2></div></div>
            <p className="detail-lede">{selected.summary}</p><section><h3>适用场景</h3><p>{selected.useCase}</p></section>
            <section className="detail-specs"><div><span>学习难度</span><strong>{difficultyLabels[selected.difficulty]}</strong></div><div><span>维护状态</span><strong>{statusLabels[selected.status]}</strong></div></section>
            <section><h3>技术生态</h3><div className="tag-list">{selected.ecosystems.map((item) => <span key={item}>{ecosystemLabels[item]}</span>)}</div></section>
            <section><h3>官方入口</h3><div className="resource-list"><a href={selected.website} target="_blank" rel="noreferrer"><BookOpen size={16}/><div><strong>官方网站</strong><small>{selected.website}</small></div><ArrowUpRight size={15}/></a><a href={selected.docs} target="_blank" rel="noreferrer"><BookOpen size={16}/><div><strong>官方文档</strong><small>{selected.docs}</small></div><ArrowUpRight size={15}/></a>{selected.github ? <a href={selected.github} target="_blank" rel="noreferrer"><GitFork size={16}/><div><strong>源代码仓库</strong><small>{selected.github}</small></div><ArrowUpRight size={15}/></a> : null}</div></section>
          </aside>
        </div>
      ) : null}
    </div>
  );
}
