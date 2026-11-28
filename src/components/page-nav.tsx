// "On this page": a strip of links to the sections of a long page. It stays at the top
// of the window while reading. On a phone it scrolls sideways; the fading right edge
// shows there is more. Sections carry scroll-mt so it never covers a heading.
export const sectionId = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function PageNav({ titles }: { titles: string[] }) {
  return (
    <nav aria-label="On this page" className="sticky top-0 z-30 mt-12 border-y border-line bg-bg">
      <ul role="list" className="container-page flex gap-x-6 overflow-x-auto whitespace-nowrap py-3 text-sm [mask-image:linear-gradient(to_right,#000_85%,transparent)] sm:[mask-image:none]">
        {titles.map((t) => (
          <li key={t}>
            <a className="nav-link text-muted no-underline hover:text-fg" href={`#${sectionId(t)}`}>
              {t}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
