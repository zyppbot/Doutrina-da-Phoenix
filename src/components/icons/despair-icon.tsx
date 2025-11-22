import { cn } from '@/lib/utils';

export const DespairIcon = ({ cracked, className, ...props }: { cracked: boolean; className?: string } & React.HTMLAttributes<SVGSVGElement>) => {
  if (cracked) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn(
          "transition-all duration-300 cursor-pointer text-destructive",
          className
        )}
        {...props}
      >
        <path d="M12 4.5l-2.5 5h-5.5l4.5 3.5-1.5 6 5-3.5 5 3.5-1.5-6 4.5-3.5h-5.5z" transform="rotate(15 12 12) scale(0.6)" />
        <path d="M9 9l-2-2" />
        <path d="M15 9l2-2" />
        <path d="M9 15l-2 2" />
        <path d="M15 15l2 2" />
        <path d="M12 6V3" />
        <path d="M12 21v-3" />
        <path d="M5.25 6.75l-2.5-1.5" />
        <path d="M18.75 17.25l2.5 1.5" />
        <path d="M3.75 18.75l1.5-2.5" />
        <path d="M20.25 5.25l-1.5 2.5" />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      stroke="none"
      className={cn(
        "transition-all duration-300 cursor-pointer text-muted-foreground/50 hover:text-muted-foreground",
        className
      )}
      overflow="visible"
      {...props}
    >
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dy=".35em"
        className="text-[1.5em] font-headline"
      >
        Ὧ
      </text>
    </svg>
  );
};
