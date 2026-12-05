import { createContext, useCallback, useContext, useState } from 'react';
import {
  getArticlesCatalog,
  getDestinationsCatalog,
  getFaqsCatalog,
  getServicesCatalog,
  getSiteContentCatalog,
} from '../lib/clientStore.js';

function toContentMap(items) {
  return items.reduce((acc, item) => {
    acc[item.key] = item.value;
    return acc;
  }, {});
}

const PlatformContext = createContext({
  services: [],
  destinations: [],
  articles: [],
  faqs: [],
  siteContent: {},
  loadingCatalog: false,
  refreshCatalog: async () => {},
});

export function PlatformProvider({ children }) {
  const [services, setServices] = useState(() => getServicesCatalog(false));
  const [destinations, setDestinations] = useState(() => getDestinationsCatalog(false));
  const [articles, setArticles] = useState(() => getArticlesCatalog(false));
  const [faqs, setFaqs] = useState(() => getFaqsCatalog());
  const [siteContent, setSiteContent] = useState(() => toContentMap(getSiteContentCatalog()));

  const refreshCatalog = useCallback(async () => {
    setServices(getServicesCatalog(false));
    setDestinations(getDestinationsCatalog(false));
    setArticles(getArticlesCatalog(false));
    setFaqs(getFaqsCatalog());
    setSiteContent(toContentMap(getSiteContentCatalog()));
  }, []);

  return (
    <PlatformContext.Provider
      value={{
        services,
        destinations,
        articles,
        faqs,
        siteContent,
        loadingCatalog: false,
        refreshCatalog,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
}

export function usePlatformCatalog() {
  return useContext(PlatformContext);
}
