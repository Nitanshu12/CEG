import Link from "next/link";
import Portrait from "./Portrait";

export default function PersonCard({ person, showPhoto = false }) {
  return (
    <Link className="person-card" href={`/people/${person.slug}`}>
      {showPhoto && <Portrait person={person} />}
      <div>
        <h3 className="person-card__name">{person.name}</h3>
        {person.role && <p className="person-card__role">{person.role}</p>}
      </div>
    </Link>
  );
}
