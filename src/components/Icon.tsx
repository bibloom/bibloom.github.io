import { Armchair, Boxes, Braces, CalendarCheck, ClipboardCheck, Dumbbell, Gauge, Gem, Headphones, HeartPulse, Image, Layers, Mail, MessageCircle, MessagesSquare, PanelsTopLeft, PawPrint, Plug, ScanSearch, Search, Shirt, ShoppingBasket, Sparkles, Sprout, Store, UtensilsCrossed, Workflow, Wrench, type LucideProps } from "lucide-react";
const map = { Armchair, Boxes, Braces, CalendarCheck, ClipboardCheck, Dumbbell, Gauge, Gem, Headphones, HeartPulse, Image, Layers, Mail, MessageCircle, MessagesSquare, PanelsTopLeft, PawPrint, Plug, ScanSearch, Search, Shirt, ShoppingBasket, Sparkles, Sprout, Store, UtensilsCrossed, Workflow, Wrench };
export function Icon({ name, ...p }: { name: string } & LucideProps) {
  const C = map[name as keyof typeof map] ?? Store;
  return <C aria-hidden="true" strokeWidth={1.9} {...p} />;
}
export const WhatsApp = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round"><path d="M3 21l1.7-5A9 9 0 1 1 8 19.4z" /><path d="M9 8.2c-.6 2.9 3.9 7.300 6.700 6.700l.9-1.700-2.100-1.200-1 .9c-1-.4-1.900-1.300-2.300-2.300l.9-1-1.200-2.100z" fill="currentColor" stroke="none" /></svg>
);
