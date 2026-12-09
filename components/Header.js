import Link from "next/link";
import Logo from "./Logo";
import MainNav from "./MainNav";
import SocialLinks from "./SocialLinks";
import { getNavigation, getSite } from "@/lib/content";

// Two rows, as in the brief: a top bar (social links, contact)
// above the logo and the main menu.
export default async function Header() {
  const site = await getSite();
  const { mainNav } = await getNavigation();

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <SocialLinks links={site.social} />
          <div className="topbar__group">
            <Link href="/contact">Contact us</Link>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container site-header__inner">
          <Logo priority />
          <MainNav items={mainNav} />
        </div>
      </header>
    </>
  );
}
