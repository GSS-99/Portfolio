const links = [
  { label: "GitHub", href: "https://github.com/GSS-99" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/gonzalosalaslink/" },
  { label: "Email", href: "mailto:gonzalosalas99@icloud.com" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p className="footer__copy">© {year} Gonzalo Salas</p>

      <ul className="footer__links">
        {links.map(({ label, href }) => {
          const isExternal = href.startsWith("http");
          return (
            <li key={label}>
              <a
                className="footer__link"
                href={href}
                {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
              >
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </footer>
  );
}