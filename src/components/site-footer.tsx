import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div><p className="eyebrow">OPEN KNOWLEDGE · OPEN SYSTEMS</p><strong>EasyInfra</strong><p>把分散的知识、工具与实验组织成可走通的学习路径。</p></div>
      <div className="footer-links">
        <Link href="/about/">项目介绍</Link><Link href="/courses/">完整课程</Link><Link href="/cases/">案例学习</Link>
        <a href="https://github.com/InfraEnv" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a>
        <a href="https://github.com/InfraEnv/easyinfra" target="_blank" rel="noreferrer">Contributing <ArrowUpRight size={13} /></a>
      </div>
      <div className="footer-meta"><span>MIT License</span><span>Built for AI Infra learners.</span></div>
    </footer>
  );
}

