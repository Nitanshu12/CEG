import Image from "next/image";
import logo from "@/public/images/ceg-logo.png";

// The opening screen: the CEG logo on white with a thin progress line.
// It shows once when the site is first opened (or refreshed) and fades out
// by itself after about a second. It is pure CSS (see "Opening screen" in
// styles/layout.css), so the page is never blocked if a script fails.
// To remove it, delete <PageLoader /> from app/layout.js.
export default function PageLoader() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="loader__inner">
        <Image src={logo} alt="" className="loader__logo" sizes="280px" priority />
        <span className="loader__bar" />
      </div>
    </div>
  );
}
