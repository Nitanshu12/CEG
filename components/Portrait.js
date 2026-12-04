import Image from "next/image";
import { getImage } from "@/lib/images";
import { initials } from "@/lib/format";

// A person's photo in a square frame, or their initials while no photo has
// been added. Framing (position, zoom) is set per photo in content/images.js.
export default function Portrait({ person, sizes = "(min-width: 60rem) 25vw, 50vw" }) {
  const photo = getImage(person.photo);

  return (
    <figure className="portrait">
      {photo ? (
        <Image
          src={photo.src}
          alt={`Portrait of ${person.name}`}
          fill
          sizes={sizes}
          style={{
            objectFit: "cover",
            objectPosition: photo.position ?? "50% 50%",
            transform: photo.zoom ? `scale(${photo.zoom})` : undefined,
            transformOrigin: photo.zoomOrigin,
            
          }}
        />
      ) : (
        <span className="portrait__initials" aria-hidden="true">
          {initials(person.name)}
        </span>
      )}
    </figure>
  );
}
