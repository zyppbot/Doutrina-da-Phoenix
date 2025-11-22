import { cn } from '@/lib/utils';

const FireIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
        <path d="M12 2C9.25 7 6.5 9.5 6.5 13.5C6.5 17.6421 9.85786 21 14 21C18.1421 21 21.5 17.6421 21.5 13.5C21.5 9.5 18.75 7 16 2C15.5 2.5 12.5 5 12 2Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 14C12 14 10.5 16 10.5 17.5C10.5 19.1569 11.8431 20.5 13.5 20.5C15.1569 20.5 16.5 19.1569 16.5 17.5C16.5 16 15 14 15 14" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);
const WaterIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
        <path d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7 12C7 12 9.5 9.5 12 9.5C14.5 9.5 17 12 17 12" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7 15C7 15 9.5 12.5 12 12.5C14.5 12.5 17 15 17 15" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);
const EarthIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
        <path d="M3 21H21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 3L20 21H4L12 3Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 12L8 21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 12L16 21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);
const AirIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
        <path d="M4 8C6.5 6 9.5 6 12 8C14.5 10 17.5 10 20 8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 12C6.5 10 9.5 10 12 12C14.5 14 17.5 14 20 12" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 16C6.5 14 9.5 14 12 16C14.5 18 17.5 18 20 16" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);
const LightIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
        <circle cx="12" cy="12" r="5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="12" y1="1" x2="12" y2="3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="12" y1="21" x2="12" y2="23" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="1" y1="12" x2="3" y2="12" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="21" y1="12" x2="23" y2="12" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);
const DarkIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const ElectricityIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const IceIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 2l-2.12 2.12L12 6.24l2.12-2.12L12 2zM6.24 7.88L7.88 6.24l2.12 2.12-1.64 1.64-2.12-2.12zM2 12l2.12-2.12L6.24 12l-2.12 2.12L2 12zM7.88 17.76l-1.64-1.64L8.36 14l1.64 1.64-2.12 2.12zM12 22l2.12-2.12L12 17.76l-2.12 2.12L12 22zM17.76 16.12l-1.64 1.64L14 15.64l1.64-1.64 2.12 2.12zM22 12l-2.12 2.12L17.76 12l2.12-2.12L22 12zM16.12 6.24l1.64 1.64L15.64 10l-1.64-1.64 2.12-2.12zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8z" />
    </svg>
);

const MetalIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
        <path d="M8 4h8l4 8-8 8-8-8 4-8z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 4l-4 8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 4l4 8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 20V12" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const WoodIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
        <path d="M12 1.5v21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 8.5a4 4 0 100-8 4 4 0 000 8z" transform="translate(8 3)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 8.5a4 4 0 100-8 4 4 0 000 8z" transform="matrix(-1 0 0 1 16 11)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const DeathIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" transform="rotate(180 12 12)" />
  </svg>
);


const LifeIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
);

const SpiritIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dy=".3em"
        fontSize="1.8em"
      >
        ∞
      </text>
    </svg>
);


export const ElementIcons: Record<string, React.FC<React.SVGProps<SVGSVGElement>>> = {
  Fogo: FireIcon,
  Água: WaterIcon,
  Ar: AirIcon,
  Terra: EarthIcon,
  Elétrico: ElectricityIcon,
  Gelo: IceIcon,
  Madeira: WoodIcon,
  Metal: MetalIcon,
  Luz: LightIcon,
  Morte: DeathIcon,
  Trevas: DarkIcon,
  Vida: LifeIcon,
  Espírito: SpiritIcon,
};

export const elementOptions = [
  'Fogo', 'Água', 'Ar', 'Terra', 'Elétrico', 'Gelo', 
  'Madeira', 'Metal', 'Luz', 'Morte', 'Trevas', 'Vida', 'Espírito'
];


type ElementalMechanic = {
  damage: number;
  effect: string | null;
  chance: number;
  range: number;
  area: number;
};

export type ElementalMechanics = Record<string, ElementalMechanic>;

export const elementalMechanics: ElementalMechanics = {
  'Fogo': { damage: 2, effect: 'queimadura', chance: 30, range: -1, area: 1 },
  'Água': { damage: -1, effect: 'Hidratação', chance: 15, range: 1, area: 1 },
  'Ar': { damage: 0, effect: null, chance: 0, range: 2, area: 2 },
  'Terra': { damage: 1, effect: 'derrubamento', chance: 48, range: -1, area: 2 },
  'Elétrico': { damage: 2, effect: 'atordoado', chance: 25, range: -2, area: 2 },
  'Gelo': { damage: 0, effect: 'lentidão', chance: 67, range: 0, area: 0 },
  'Madeira': { damage: 1, effect: 'emaranhamento', chance: 13, range: 0, area: -2 },
  'Metal': { damage: 3, effect: null, chance: 0, range: -1, area: -1 },
  'Luz': { damage: 0, effect: 'ofuscamento', chance: 57, range: 2, area: 2 },
  'Morte': { damage: 4, effect: 'necrose', chance: 50, range: -3, area: 0 },
  'Trevas': { damage: -2, effect: 'amalgamento', chance: 75, range: 1, area: 1 },
  'Vida': { damage: -2, effect: 'transfusão vital', chance: 65, range: -2, area: 3 },
  'Espírito': { damage: -2, effect: 'Ferida arcana', chance: 39, range: 1, area: -2 },
};
