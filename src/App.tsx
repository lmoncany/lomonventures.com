import { useEffect, useState } from "react";
import MarketingPage from "./components/MarketingPage";
import PocHomepage from "./components/PocHomepage";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";
import NotFound from "./components/NotFound";
import { parsePath, type SiteRoute } from "./routes";

export interface AppProps {
  /** Supplied during prerender; the browser falls back to location.pathname. */
  route?: SiteRoute;
  notFound?: boolean;
}

function App({ route: routeProp, notFound = false }: AppProps) {
  const route = routeProp ?? parsePath(typeof window === "undefined" ? "/" : window.location.pathname);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    if (localStorage.getItem("lomon-theme") === "dark") setTheme("dark");
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("lomon-theme", theme);
  }, [theme]);

  return (
    <div className="poc-site">
      <SiteHeader
        locale={route.locale}
        theme={theme}
        currentPath={route.path}
        onLocaleChange={(locale) => {
          window.location.href = locale === "en" ? route.path.replace(/^\/(fr|it)/, "") || "/" : `/${locale}${route.path.replace(/^\/(fr|it)/, "")}`;
        }}
        onThemeToggle={() => setTheme((current) => (current === "light" ? "dark" : "light"))}
      />
      {notFound ? (
        <NotFound locale={route.locale} />
      ) : route.page ? (
        <MarketingPage locale={route.locale} pageKey={route.page} />
      ) : (
        <PocHomepage locale={route.locale} />
      )}
      <SiteFooter locale={route.locale} />
    </div>
  );
}

export default App;
