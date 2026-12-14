const profiles = [
  { name: "LinkedIn", href: "https://es.linkedin.com/in/mikelarnaiz" },
  { name: "GitHub", href: "https://github.com/MikelArnaiz" },
];

export function ProfileLinks() {
  return profiles.map(({ name, href }) => (
    <a key={name} href={href}>
      {name}
    </a>
  ));
}
