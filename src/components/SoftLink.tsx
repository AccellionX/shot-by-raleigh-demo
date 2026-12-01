import type { ReactNode } from "react";

type SoftLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
};

export function SoftLink({
  href,
  children,
  className = "",
  external = false,
}: SoftLinkProps) {
  return (
    <a
      href={href}
      className={`soft-link ${className}`}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : undefined)}
    >
      <span>{children}</span>
      <span aria-hidden className="translate-y-px text-[0.85em]">
        →
      </span>
    </a>
  );
}
