import { Mark } from "@/components/brand/mark";
import { DottedButton } from "@/components/ui/dotted-button";
import { footerLinks, site } from "@/content/links";
import { container, label, rule } from "@/lib/styles";

export function Footer() {
  return (
    <footer className={`border-t ${rule}`}>
      <div className={`${container} flex flex-col-reverse items-center gap-6 py-8 sm:flex-row sm:justify-between`}>
        <p className={`${label} flex items-center gap-3 text-muted`}>
          <Mark className="size-4" />
          &copy; {site.year} nod
        </p>
        <nav aria-label="Footer" className="-mx-3 flex flex-wrap justify-center gap-2">
          {footerLinks.map((link) => (
            <DottedButton key={link.label} href={link.href} external={link.external}>
              {link.label}
            </DottedButton>
          ))}
        </nav>
      </div>
    </footer>
  );
}
