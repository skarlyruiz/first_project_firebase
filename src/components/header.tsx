import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onCtaClick: () => void;
}

export default function Header({ onCtaClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center space-x-2">
          <Icons.logo className="h-7 w-7 text-primary" />
          <span className="font-bold text-xl tracking-tight">
            Enterprise Cloud Hub
          </span>
        </div>
        <Button onClick={onCtaClick}>Request a Consultation</Button>
      </div>
    </header>
  );
}
