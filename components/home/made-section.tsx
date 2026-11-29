import { CropFrame } from "@/components/ui/crop-frame";
import { DottedButton } from "@/components/ui/dotted-button";
import { Section } from "@/components/ui/section";
import { madeProducts } from "@/content/products";
import { reveal } from "@/lib/styles";

export function MadeSection() {
  return (
    <Section label="Made" className={`flex flex-col items-center gap-12 ${reveal}`}>
      <CropFrame>
        <h2 className="font-mono text-sm">Made</h2>
      </CropFrame>
      <ul className="flex flex-wrap justify-center gap-x-6 gap-y-4">
        {madeProducts.map((product) => (
          <li key={product.name}>
            <DottedButton href={product.url} icon={product.icon} external>
              {product.name}
            </DottedButton>
          </li>
        ))}
      </ul>
    </Section>
  );
}
