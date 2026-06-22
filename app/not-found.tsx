import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { AnchorLink } from "@/components/ui/AnchorLink";
import { sectionLinks, siteConfig } from "@/lib/site-config";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center py-32">
      <Container className="text-center">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent-light">
          404
        </p>
        <h1 className="mt-4 font-display text-h1 font-light text-foreground">
          Страница не найдена
        </h1>
        <p className="mx-auto mt-6 max-w-md text-base font-light text-muted">
          Такой страницы нет. {siteConfig.name} — одностраничный сайт, все
          разделы на главной.
        </p>
        <div className="mt-10">
          <Button variant="primary" asChild>
            <AnchorLink href={sectionLinks.home}>На главную</AnchorLink>
          </Button>
        </div>
      </Container>
    </section>
  );
}
