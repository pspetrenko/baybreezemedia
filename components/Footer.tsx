import Container from "./ui/Container";
import Logo from "./ui/Logo";
import { footer } from "@/lib/content";
import { socialIcons } from "./ui/Icons";

export default function Footer() {
  return (
    <footer className="bg-white py-12">
      <Container className="flex flex-col items-center gap-6 text-center">
        <Logo />

        <ul className="flex items-center gap-4">
          {footer.socials.map((social) => {
            const Icon = socialIcons[social.network];
            return (
              <li key={social.network}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-lagoon-50 text-lagoon-600 transition-all duration-200 hover:-translate-y-0.5 hover:bg-lagoon-100"
                >
                  <Icon className="h-5 w-5" />
                </a>
              </li>
            );
          })}
        </ul>

        <p className="text-sm text-ink/55">{footer.copyright}</p>
      </Container>
    </footer>
  );
}
