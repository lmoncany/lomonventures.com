import MarketingPage from "./components/MarketingPage";
import MvpPage from "./components/MvpPage";
import Homepage from "./components/Homepage";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";
import NotFound from "./components/NotFound";
import { CaseStudyPage, WorkIndex } from "./components/WorkPages";
import WrappedPage from "./components/WrappedPage";
import EventPage from "./components/EventPage";
import { parsePath, type SiteRoute } from "./routes";

export interface AppProps {
  /** Supplied during prerender; the browser falls back to location.pathname. */
  route?: SiteRoute;
  notFound?: boolean;
}

function App({ route: routeProp, notFound = false }: AppProps) {
  const route = routeProp ?? parsePath(typeof window === "undefined" ? "/" : window.location.pathname);
  if (route.wrapped && !notFound) {
    // Full-screen story: no site header or footer.
    return (
      <div className="poc-site">
        <WrappedPage locale={route.locale} />
      </div>
    );
  }
  if (route.event && !notFound) {
    // Full-screen event landing page, in the Wrapped style: no site header or footer.
    return (
      <div className="poc-site">
        <EventPage locale={route.locale} />
      </div>
    );
  }
  return (
    <div className="poc-site">
      <SiteHeader
        locale={route.locale}
        currentPath={route.path}
        onLocaleChange={(locale) => {
          window.location.href = locale === "en" ? route.path.replace(/^\/(fr|it)/, "") || "/" : `/${locale}${route.path.replace(/^\/(fr|it)/, "")}`;
        }}
      />
      {notFound ? (
        <NotFound locale={route.locale} />
      ) : route.work === "index" ? (
        <WorkIndex locale={route.locale} />
      ) : route.work ? (
        <CaseStudyPage locale={route.locale} slug={route.work} />
      ) : route.mvp ? (
        <MvpPage locale={route.locale} />
      ) : route.page ? (
        <MarketingPage locale={route.locale} pageKey={route.page} />
      ) : (
        <Homepage locale={route.locale} />
      )}
      <SiteFooter locale={route.locale} />
    </div>
  );
}

export default App;
