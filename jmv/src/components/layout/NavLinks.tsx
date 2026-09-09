import Link from "next/link";
import { navLinks } from "@/data/navigation";

interface NavLinksProps {
  onClick?: () => void;
}

export default function NavLinks({ onClick }: NavLinksProps) {
  return (
    <nav className="flex items-center gap-8">
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={onClick}
          className="text-[13px] font-semibold tracking-[-0.01em] text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
