import Link from "next/link";
import { LuBrainCircuit, LuBuilding2, LuHardHat, LuPickaxe, LuShieldHalf, LuSprout, LuTrendingUp, LuZap } from "react-icons/lu";

// The research areas sliding along the foot of the homepage hero, four in
// view (two on small screens). The strip moves continuously and pauses while
// the pointer or keyboard focus is on it. Each area fills with its own colour
// (research-areas.js `color`) on hover, over a large faint icon watermark.
// The list is drawn twice so the loop is seamless; the copy is hidden from
// screen readers and the keyboard.
const icons = {
  "strategic-affairs-defence-technology": LuShieldHalf,
  "ai-frontier-technologies": LuBrainCircuit,
  "energy-mobility-transition": LuZap,
  "climate-environment": LuSprout,
  "cities-urban-resilience": LuBuilding2,
  "economic-strategy-growth": LuTrendingUp,
  "critical-minerals-supply-chains": LuPickaxe,
  "future-of-work-human-capital": LuHardHat,
};

function Tile({ area, index, copy }) {
  const Icon = icons[area.slug] ?? LuTrendingUp;
  return (
    <li className="sector" style={{ "--sector": area.color }} aria-hidden={copy || undefined}>
      <Link href={`/research/${area.slug}`} tabIndex={copy ? -1 : undefined}>
        <span className="sector__num">{String(index + 1).padStart(2, "0")}</span>
        <span className="sector__title">{area.title}</span>
        <Icon className="sector__mark" aria-hidden="true" />
      </Link>
    </li>
  );
}

export default function SectorSlider({ areas }) {
  return (
    <nav className="sector-slider" aria-label="Research areas">
      <div className="container">
        <div className="sector-slider__viewport">
          <ul className="sector-slider__track">
            {areas.map((area, index) => (
              <Tile area={area} index={index} key={area.slug} />
            ))}
            {areas.map((area, index) => (
              <Tile area={area} index={index} copy key={`${area.slug}-copy`} />
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
