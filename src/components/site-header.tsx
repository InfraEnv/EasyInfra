"use client";

import { GitFork, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BrandMark } from "./brand-mark";
import { SearchDialog } from "./search-dialog";
import { ThemeToggle } from "./theme-toggle";

const nav = [
  ["/learn/", "学习路径", "Learn"], ["/map/", "知识地图", "Map"],
  ["/courses/", "完整课程", "Courses"], ["/stack/", "软件图鉴", "Stack"], ["/lab/", "模拟实验", "Lab"],
  ["/cases/", "案例", "Cases"], ["/about/", "关于", "About"],
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <BrandMark />
        <nav className="desktop-nav" aria-label="主导航">
          {nav.map(([href, zh, en]) => (
            <Link key={href} href={href} className={pathname.startsWith(href) ? "active" : ""}><span>{zh}</span><small>{en}</small></Link>
          ))}
        </nav>
        <div className="header-actions">
          <SearchDialog compact />
          <ThemeToggle />
          <a className="icon-button" href="https://github.com/InfraEnv" target="_blank" rel="noreferrer" aria-label="在新窗口打开 InfraEnv GitHub 组织"><GitFork size={18} /></a>
          <button className="icon-button mobile-menu-button" type="button" onClick={() => setMenuOpen((value) => !value)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label="切换导航菜单">{menuOpen ? <X size={19} /> : <Menu size={19} />}</button>
        </div>
      </div>
      {menuOpen ? <nav id="mobile-navigation" className="mobile-nav" aria-label="移动端导航">{nav.map(([href, zh, en]) => <Link key={href} href={href} onClick={() => setMenuOpen(false)}><span>{zh}</span><small>{en}</small></Link>)}</nav> : null}
    </header>
  );
}
