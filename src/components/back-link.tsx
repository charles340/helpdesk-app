import Link from 'next/link';
import { ArrowLeftIcon } from 'lucide-react';

/** The small link above a page's heading that goes one level up. */
export function BackLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="text-muted-foreground hover:text-foreground flex w-fit items-center gap-1 text-sm"
    >
      <ArrowLeftIcon className="size-4" /> {children}
    </Link>
  );
}
