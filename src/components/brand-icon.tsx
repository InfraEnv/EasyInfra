import { siAmd, siAnaconda, siCmake, siDocker, siGnu, siGrafana, siIntel, siKubernetes, siLlvm, siNvidia, siPrometheus, siPytorch, siRay, siTensorflow, siVllm, type SimpleIcon } from "simple-icons";

const icons: Record<string, SimpleIcon> = { nvidia: siNvidia, amd: siAmd, intel: siIntel, cmake: siCmake, docker: siDocker, pytorch: siPytorch, tensorflow: siTensorflow, kubernetes: siKubernetes, ray: siRay, grafana: siGrafana, prometheus: siPrometheus, anaconda: siAnaconda, vllm: siVllm, gnu: siGnu, llvm: siLlvm };

export function BrandIcon({ slug, name, color }: { slug?: string; name: string; color?: string }) {
  const icon = slug ? icons[slug] : undefined;
  if (!icon) return <span className="fallback-brand" style={{ color }}>{name.replace(/[^A-Za-z0-9]/g, "").slice(0, 2).toUpperCase()}</span>;
  return <svg className="brand-icon" role="img" aria-label={`${name} 标志`} viewBox="0 0 24 24" fill={color ?? `#${icon.hex}`}><path d={icon.path}/></svg>;
}

