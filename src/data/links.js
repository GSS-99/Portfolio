export const email = "gonzalosalas99@icloud.com";

export const links = [
  { label: "GitHub", href: "https://github.com/GSS-99" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/gonzalosalaslink/" },
  { label: "CodeSandbox", href: "https://codesandbox.io/u/gss-99" },
  { label: "Email", href: "mailto:gonzalosalas99@icloud.com" },
];

// Opens http(s) links in a new tab; mailto: and internal links open normally.
export function linkProps(href) {
  return href.startsWith("http")
    ? { href, target: "_blank", rel: "noopener noreferrer" }
    : { href };
}