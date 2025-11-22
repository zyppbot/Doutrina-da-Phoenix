import { cn } from '@/lib/utils';

export const FeatIcon = ({ used, className, ...props }: { used: boolean; className?: string } & React.HTMLAttributes<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      stroke="none"
      className={cn(
        "transition-all duration-300 cursor-pointer",
        used ? "text-muted-foreground/50 hover:text-muted-foreground" : "text-yellow-400 hover:text-yellow-500",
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
        style={used ? {} : { filter: 'drop-shadow(0 0 5px currentColor)' }}
      >
        𐠲
      </text>
    </svg>
  );
};
