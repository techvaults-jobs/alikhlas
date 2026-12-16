import { BadgeCheck, Headset, RotateCcw, Truck } from "lucide-react";
import { site } from "@/lib/site";
import { formatPrice } from "@/lib/utils";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";

const props = [
  { Icon: Truck, title: "Fast delivery", text: `Free on orders above ${formatPrice(site.freeDeliveryThreshold)}` },
  { Icon: BadgeCheck, title: "Quality assured", text: "Every item checked before dispatch" },
  { Icon: RotateCcw, title: "Easy returns", text: "7-day hassle-free returns" },
  { Icon: Headset, title: "Real people", text: "Chat with us on WhatsApp, anytime" },
];

export function ValueProps() {
  return (
    <section className="border-b border-line bg-white">
      <RevealGroup className="container-x grid grid-cols-2 divide-line lg:grid-cols-4 lg:divide-x">
        {props.map(({ Icon, title, text }) => (
          <RevealItem key={title} className="group flex items-center gap-4 px-2 py-6 lg:px-8">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700 transition duration-500 group-hover:rotate-[360deg] group-hover:bg-brand-800 group-hover:text-accent-400">
              <Icon className="size-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-ink">{title}</span>
              <span className="block text-xs text-muted">{text}</span>
            </span>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
