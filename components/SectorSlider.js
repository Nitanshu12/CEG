import Link from "next/link";
import { LuBrainCircuit, LuFactory, LuZap } from "react-icons/lu";

const icons = {
  energy: LuZap,
  "ai-frontier-technologies": LuBrainCircuit,
  "advanced-manufacturing": LuFactory,
};

function Tile({ area, index, copy }) {
  const Icon = icons[area.slug];
  return (
    <li className="sector" aria-hidden={copy || undefined}>
      <Link tabIndex={copy ? -1 : undefined} href={`/research/${area.slug}`}>
        <span className="sector__num">{String(index + 1).padStart(2, "0")}</span>
        <span className="sector__title">{area.title}</span>
        <Icon className="sector__mark" aria-hidden="true" />
      </Link>
    </li>
  );
}

export default function SectorSlider({ areas }) {
  return (
    <nav className="sector-slider__viewport" aria-label="Research areas">
      <ul className="sector-slider__track">
        {[false, true].map((copy) =>
          areas.map((area, index) => (
            <Tile area={area} index={index} copy={copy} key={`${area.slug}-${copy}`} />
          ))
        )}
      </ul>
    </nav>
  );
}
