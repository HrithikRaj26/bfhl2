"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/", label: "Overview" },
  { href: "/employee", label: "Employee App" },
  { href: "/twin", label: "Digital Twin" },
  { href: "/chro", label: "CHRO Command" },
  { href: "/underwriter", label: "Underwriter" },
];

export default function Nav() {
  const path = usePathname();
  return (
    <nav className="nav">
      <div className="wrap">
        <Link href="/" className="brand">
          <span className="dot" />
          Aarogya&nbsp;AI
        </Link>
        {TABS.map((t) => {
          const active = t.href === "/" ? path === "/" : path.startsWith(t.href);
          return (
            <Link key={t.href} href={t.href} className={`tab${active ? " active" : ""}`}>
              {t.label}
            </Link>
          );
        })}
        <span className="spacer" />
        <span className="pill">Risk-reduction engine</span>
      </div>
    </nav>
  );
}
