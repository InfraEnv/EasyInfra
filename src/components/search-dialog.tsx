"use client";

import { Search, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { searchIndex } from "@/lib/search-index";

export function SearchDialog({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault(); setOpen(true);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => { if (open) window.setTimeout(() => inputRef.current?.focus(), 0); }, [open]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return searchIndex.slice(0, 8);
    return searchIndex.filter((item) => `${item.title} ${item.description} ${item.keywords}`.toLowerCase().includes(needle)).slice(0, 12);
  }, [query]);

  return (
    <>
      <button className={compact ? "icon-button" : "search-trigger"} onClick={() => setOpen(true)} aria-label="打开站内搜索">
        <Search size={16} />
        {compact ? null : <><span>搜索课程、知识、工具与案例</span><kbd>⌘ K</kbd></>}
      </button>
      {open ? (
        <div className="dialog-backdrop" role="presentation" onMouseDown={() => setOpen(false)}>
          <section className="search-dialog" role="dialog" aria-modal="true" aria-label="站内搜索" onMouseDown={(event) => event.stopPropagation()}>
            <div className="search-input-row">
              <Search size={19} aria-hidden="true" />
              <input ref={inputRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="例如：Slow Worker、AllReduce、CUDA…" aria-label="搜索内容" />
              <button className="icon-button" onClick={() => setOpen(false)} aria-label="关闭搜索"><X size={18} /></button>
            </div>
            <div className="search-results" aria-live="polite">
              {results.length ? results.map((item) => (
                <Link key={item.id} href={item.href} onClick={() => setOpen(false)} className="search-result">
                  <span className="eyebrow">{item.type}</span><strong>{item.title}</strong><small>{item.description}</small>
                </Link>
              )) : <p className="empty-state">没有匹配结果。试试更短的技术名词。</p>}
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}
