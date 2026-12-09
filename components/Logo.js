import Image from "next/image";
import Link from "next/link";
import logo from "@/public/images/ceg-logo.png";

// The CEG logo, linking home. The file is public/images/ceg-logo.png (a
// transparent PNG); to change the logo, replace that file.
// On the navy footer (onInk) it sits on a white plate, since the logo's own
// navy would not show against navy.
export default function Logo({ onInk = false, priority = false }) {
  return (
    <Link href="/" className={onInk ? "logo logo--on-ink" : "logo"}>
      <Image src={logo} alt="Centre for Economic Growth, home" className="logo__image" sizes="100px" priority={priority} />
    </Link>
  );
}
