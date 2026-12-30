import { LuArrowUpRight, LuBookOpen, LuMessagesSquare, LuGraduationCap, LuPlus } from "react-icons/lu";
import PageHeader from "@/components/PageHeader";
import { collaborationRoutes } from "@/lib/collaboration";
import { getSite } from "@/lib/content";

export const metadata = {
  title: "Work with us",
  description: "Ways to collaborate with the Centre for Economic Growth.",
};

const icons = {
  "research-partnerships": LuBookOpen,
  "events-and-dialogue": LuMessagesSquare,
  "fellowships-and-careers": LuGraduationCap,
};

export default async function WorkWithUsPage() {
  const { contact } = await getSite();

  return (
    <>
      <PageHeader title="Work with us" trail={[{ label: "About us", href: "/about" }]} />
      <section className="section section--tight">
        <div className="container">
          <ul className="ways">
            {collaborationRoutes.map(({ id, title, text, action }) => {
              const Icon = icons[id];
              return (
                <li key={id}>
                  <details className="way" id={id}>
                    <summary>
                      <Icon className="way__icon" aria-hidden="true" />
                      <LuPlus className="way__toggle" aria-hidden="true" />
                      <h2>{title}</h2>
                    </summary>
                    <div className="way__body">
                      <p>{text}</p>
                      <a href={`mailto:${contact.email}?subject=${encodeURIComponent(title)}`}>
                        {action} <LuArrowUpRight aria-hidden="true" />
                      </a>
                    </div>
                  </details>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
