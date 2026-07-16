import { Container } from "@/components/ui/Card";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export function PageHero({
  title,
  description,
  breadcrumbs,
}: {
  title: string;
  description?: string;
  breadcrumbs: { label: string; href?: string }[];
}) {
  return (
    <div className="pt-10 pb-6">
      <Container>
        <Breadcrumb items={breadcrumbs} />
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{title}</h1>
        {description && (
          <p className="mt-3 text-zinc-600 dark:text-zinc-400 max-w-2xl leading-8">
            {description}
          </p>
        )}
      </Container>
    </div>
  );
}
