import { links, linkProps } from "../data/links"

export default function TopBar() {
  return (
    <div className="topbar">
      <ul className="topbar__links">
        {links.map(({ label, href }) => (
          <li key={label}>
            <a className="topbar__link" {...linkProps(href)}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}