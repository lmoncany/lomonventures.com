import BrandMark from "./BrandMark";
import Icon from "./Icon";
import {
  chromeCopy,
  localeFlags,
  localeNames,
  localizedPath,
  siteLocales,
  type SiteLocale,
} from "../siteContent";

interface SiteChromeProps {
  locale: SiteLocale;
  currentPath: string;
  onLocaleChange: (locale: SiteLocale) => void;
}

const whatsappHref = `https://wa.me/33658928752?text=${encodeURIComponent("Hi, I have a product idea or business workflow I want to build.")}`;
const offerNavItems: Record<SiteLocale, [string, string, string][]> = {
  en: [
    ["MVP in 30 days", "/offers#mvp-in-30-days", "Scope, build, handover"],
    ["Vibedoctor", "/vibedoctor", "We fix your AI website/app"],
    ["RoastMySaas", "/roastmysaas", "Positioning and conversion audit"],
  ],
  fr: [
    ["MVP en 30 jours", "/fr/offers#mvp-en-30-jours", "Cadrage, build, transmission"],
    ["Vibedoctor", "/fr/vibedoctor", "Votre site/app IA corrigé"],
    ["RoastMySaas", "/fr/roastmysaas", "Audit positionnement et conversion"],
  ],
  it: [
    ["MVP in 30 giorni", "/it/offers#mvp-in-30-giorni", "Scope, build, consegna"],
    ["Vibedoctor", "/it/vibedoctor", "Fix per siti/app AI"],
    ["RoastMySaas", "/it/roastmysaas", "Audit posizionamento e conversione"],
  ],
};
const footerSocialLinks = [
  ["YouTube", "https://www.youtube.com/@lmoncany"],
  ["LinkedIn", "https://www.linkedin.com/in/lmoncany/"],
  ["X", "https://x.com/lmoncany"],
  ["GitHub", "https://github.com/lmoncany"],
];

function withHash(path: string, hash: string) {
  return `${path}${hash}`;
}

export function SiteHeader({ locale, currentPath, onLocaleChange }: SiteChromeProps) {
  const copy = chromeCopy[locale];
  const homePath = localizedPath(locale);
  const offersPath = localizedPath(locale, "/offers");

  return (
    <header className="poc-nav">
      <div className="poc-shell poc-nav__inner">
        <a href={localizedPath(locale)} className="poc-brand" aria-label="Lomon Ventures home">
          <span className="poc-brand__mark"><BrandMark /></span>
          <span>Lomon Ventures</span>
        </a>
        <nav className="poc-nav__links" aria-label="Main navigation">
          <a href={withHash(homePath, "#how-it-works")}>{copy.how}</a>
          <div className="poc-nav-menu">
            <a href={offersPath} className="poc-nav-menu__trigger">
              {copy.offers}
              <Icon name="arrowRight" className="h-3 w-3" />
            </a>
            <div className="poc-nav-menu__panel">
              {offerNavItems[locale].map(([label, href, description]) => (
                <a href={href} key={label}><span>{label}</span><small>{description}</small></a>
              ))}
            </div>
          </div>
          <a href={localizedPath(locale, "/resources")}>{copy.resources}</a>
          <a href={localizedPath(locale, "/newsletter")}>{copy.newsletter}</a>
        </nav>
        <div className="poc-nav__actions">
          <label className="poc-language" aria-label="Language">
            <span>{localeFlags[locale]}</span>
            <select value={locale} onChange={(event) => onLocaleChange(event.target.value as SiteLocale)}>
              {siteLocales.map((item) => <option value={item} key={item}>{localeNames[item]}</option>)}
            </select>
          </label>
          <a href={whatsappHref} target="_blank" rel="noreferrer" className="poc-cta poc-cta--compact">
            <span>{copy.cta}</span>
          </a>
        </div>
      </div>
      <span className="sr-only">{currentPath}</span>
    </header>
  );
}

export function SiteFooter({ locale }: Pick<SiteChromeProps, "locale">) {
  const copy = chromeCopy[locale];
  return (
    <footer className="poc-footer">
      <div className="poc-shell poc-footer__inner">
        <p><strong>Lomon Ventures</strong> · {copy.tagline}</p>
        <nav>
          <a href={localizedPath(locale, "/resources")}>{copy.resources}</a>
          <a href={localizedPath(locale, "/offers")}>{copy.offers}</a>
          <a href={localizedPath(locale, "/newsletter")}>{copy.newsletter}</a>
          <a href={localizedPath(locale, "/about")}>{copy.about}</a>
        </nav>
        <div className="poc-footer__social" aria-label="Social links">
          {footerSocialLinks.map(([label, href]) => (
            <a href={href} target="_blank" rel="noreferrer" key={href}>{label}</a>
          ))}
        </div>
        <p>© 2026</p>
      </div>
    </footer>
  );
}
