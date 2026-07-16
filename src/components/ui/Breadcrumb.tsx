import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export function Breadcrumb({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-zinc-500">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && <ChevronLeft className="h-3.5 w-3.5 opacity-50" />}
            {item.href ? (
              <Link
                href={item.href}
                className="hover:text-rose-600 transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-zinc-800 dark:text-zinc-200 font-medium">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
