import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full py-xl px-margin-desktop flex flex-col md:flex-row justify-between items-center gap-lg border-t border-outline-variant bg-background z-10">
      <div className="font-headline-md text-headline-md font-bold text-on-surface">
        FlowAPI
      </div>
      <div className="flex flex-wrap justify-center gap-lg font-label-caps text-label-caps text-on-surface-variant">
        <Link href="#" className="hover:text-primary transition-colors">Company</Link>
        <Link href="#" className="hover:text-primary transition-colors">Legal</Link>
        <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
        <Link href="#" className="hover:text-primary transition-colors">Twitter</Link>
        <Link href="#" className="hover:text-primary transition-colors">GitHub</Link>
        <Link href="#" className="hover:text-primary transition-colors">Discord</Link>
      </div>
      <div className="font-body-base text-body-base text-on-surface-variant text-center md:text-right">
        © 2024 FlowAPI Inc. Built for high-performance scraping.
      </div>
    </footer>
  );
}
