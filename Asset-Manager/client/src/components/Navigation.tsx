import { Link, useLocation } from "wouter";
import { LayoutDashboard, Activity, Scale, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Playground", icon: LayoutDashboard },
    { href: "/performance", label: "Performance", icon: Activity },
    { href: "/architecture", label: "Redux vs Zustand", icon: Scale },
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-card/90 backdrop-blur-md border border-border shadow-2xl rounded-full px-6 py-3 z-50 flex items-center gap-2">
      {navItems.map((item) => {
        const isActive = location === item.href;
        return (
          <Link key={item.href} href={item.href}>
            <div className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-full cursor-pointer transition-all duration-200",
              isActive 
                ? "bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/25 scale-105" 
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            )}>
              <item.icon className="w-4 h-4" />
              <span className="text-sm">{item.label}</span>
            </div>
          </Link>
        );
      })}
    </nav>
  );
}
