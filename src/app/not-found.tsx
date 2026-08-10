import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return <main id="main-content" className="not-found"><span>404 / ROUTE NOT MAPPED</span><h1>这个节点还没有接入地图。</h1><p>返回首页，或从学习路径重新选择入口。</p><Link className="primary-button" href="/"><ArrowLeft size={16}/>返回 EasyInfra</Link></main>;
}

