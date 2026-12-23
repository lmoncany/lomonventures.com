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
import { workCopy } from "../workContent";

interface SiteChromeProps {
  locale: SiteLocale;
  currentPath: string;
  onLocaleChange: (locale: SiteLocale) => void;
}

const whatsappHref = `https://wa.me/33658928752?text=${encodeURIComponent("Hi, I have a product idea or business workflow I want to build.")}`;
const offerNavItems: Record<SiteLocale, [string, string, string][]> = {
  en: [
    ["MVP in 30 days", "/mvp", "Your process as software, live in 30 days"],
    ["Vibedoctor", "/vibedoctor", "We fix your AI website/app"],
  ],
  fr: [
    ["MVP en 30 jours", "/fr/mvp", "Votre méthode en logiciel, en ligne en 30 jours"],
    ["Vibedoctor", "/fr/vibedoctor", "Votre site ou app IA remis d'aplomb"],
  ],
  it: [
    ["MVP in 30 giorni", "/it/mvp", "Il tuo metodo in software, online in 30 giorni"],
    ["Vibedoctor", "/it/vibedoctor", "Fix per siti/app AI"],
  ],
};
const mvpShort: Record<SiteLocale, string> = { en: "MVP 30 days", fr: "MVP 30 jours", it: "MVP 30 giorni" };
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
  const mvpHref = localizedPath(locale, "/mvp");
  const onMvp = currentPath === mvpHref;

  return (
    <header className="poc-nav">
      <div className="poc-shell poc-nav__inner">
        <a href={localizedPath(locale)} className="poc-brand" aria-label="Lomon Ventures home">
          <span className="poc-brand__mark"><BrandMark /></span>
          <span>Lomon Ventures</span>
        </a>
        <nav className="poc-nav__links" aria-label="Main navigation">
          <a href={localizedPath(locale, "/work")}>{workCopy[locale].nav}</a>
          <a href={mvpHref} className="poc-nav__mvp" aria-current={onMvp ? "page" : undefined}>{offerNavItems[locale][0][0]}</a>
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
          <a href={mvpHref} className="poc-nav__mvp poc-nav__mvp--mobile" aria-current={onMvp ? "page" : undefined}>{mvpShort[locale]}</a>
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
          <a href={localizedPath(locale, "/work")}>{workCopy[locale].nav}</a>
          <a href={localizedPath(locale, "/mvp")}>{offerNavItems[locale][0][0]}</a>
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
