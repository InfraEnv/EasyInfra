import Link from "next/link";

export function BrandMark() {
  return (
    <Link href="/" className="brand-mark" aria-label="EasyInfra 首页">
      <span className="brand-glyph" aria-hidden="true">EI</span>
      <span className="brand-copy"><strong>EasyInfra</strong><small>by InfraEnv</small></span>
    </Link>
  );
}

