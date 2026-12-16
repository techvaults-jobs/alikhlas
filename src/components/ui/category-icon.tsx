import { ChefHat, Shirt, ShoppingBasket, Sofa, Sparkles, WashingMachine, type LucideProps } from "lucide-react";
import type { Category } from "@/lib/catalog";

const icons = {
  shirt: Shirt,
  "chef-hat": ChefHat,
  "washing-machine": WashingMachine,
  sofa: Sofa,
  sparkles: Sparkles,
  "shopping-basket": ShoppingBasket,
};

export function CategoryIcon({ name, ...props }: { name: Category["icon"] } & LucideProps) {
  const Icon = icons[name];
  return <Icon {...props} />;
}
