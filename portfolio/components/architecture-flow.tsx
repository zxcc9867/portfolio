import type { ArchitectureNode } from "@/types/portfolio";
import type { Locale } from "@/lib/i18n";

export function ArchitectureFlow({ nodes, locale, compact = false }: { nodes: ArchitectureNode[]; locale: Locale; compact?: boolean }) {
  return (
    <div className={compact ? "architecture-flow architecture-compact" : "architecture-flow"}>
      {nodes.map((node, index) => (
        <div className="architecture-step" key={`${node.label.en}-${index}`}>
          <div className="architecture-node">
            <strong>{node.label[locale]}</strong>
            {node.detail ? <span>{node.detail[locale]}</span> : null}
          </div>
          {index < nodes.length - 1 ? <span className="architecture-arrow" aria-hidden="true">→</span> : null}
        </div>
      ))}
    </div>
  );
}
