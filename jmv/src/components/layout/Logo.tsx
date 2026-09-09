import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="#home"
      className="text-xl font-extrabold tracking-tight text-zinc-950 dark:text-white"
    >
      Jamshad<span className="text-violet-600 dark:text-violet-400">.dev</span>
    </Link>
  );
}
