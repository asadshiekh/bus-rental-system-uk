import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  INITIAL_DESTINATIONS,
  INITIAL_FAQS,
  INITIAL_SERVICES,
  INITIAL_SITE_CONTENT,
} from '../data/seedContent.ts';
import type {
  DestinationPageData,
  FaqRecord,
  ServicePageData,
  SiteContentRecord,
} from '../types/platform.ts';

interface PlatformContextValue {
  services: ServicePageData[];
  destinations: DestinationPageData[];
  faqs: FaqRecord[];
  siteContent: Record<string, string>;
  loadingCatalog: boolean;
  refreshCatalog: () => Promise<void>;
}

const defaultContentMap = INITIAL_SITE_CONTENT.reduce<Record<string, string>>((acc, item) => {
  acc[item.key] = item.value;
  return acc;
}, {});

const PlatformContext = createContext<PlatformContextValue>({
  services: INITIAL_SERVICES,
  destinations: INITIAL_DESTINATIONS,
  faqs: INITIAL_FAQS,
  siteContent: defaultContentMap,
  loadingCatalog: false,
  refreshCatalog: async () => {},
});

export function PlatformProvider({ children }: { children: ReactNode }) {
  const [services, setServices] = useState<ServicePageData[]>(INITIAL_SERVICES);
  const [destinations, setDestinations] = useState<DestinationPageData[]>(INITIAL_DESTINATIONS);
  const [faqs, setFaqs] = useState<FaqRecord[]>(INITIAL_FAQS);
  const [siteContent, setSiteContent] = useState<Record<string, string>>(defaultContentMap);
  const [loadingCatalog, setLoadingCatalog] = useState(true);

  const refreshCatalog = useCallback(async () => {
    try {
      const res = await fetch('/api/catalog');
      if (!res.ok) return;
      const data = (await res.json()) as {
        services?: ServicePageData[];
        destinations?: DestinationPageData[];
        faqs?: FaqRecord[];
        siteContent?: SiteContentRecord[];
      };
      if (Array.isArray(data.services) && data.services.length > 0) setServices(data.services);
      if (Array.isArray(data.destinations) && data.destinations.length > 0)
        setDestinations(data.destinations);
      if (Array.isArray(data.faqs)) setFaqs(data.faqs);
      if (Array.isArray(data.siteContent)) {
        const nextMap = data.siteContent.reduce<Record<string, string>>((acc, item) => {
          acc[item.key] = item.value;
          return acc;
        }, {});
        setSiteContent((prev) => ({ ...prev, ...nextMap }));
      }
    } catch {
      // Keep initial catalog on transient network error
    } finally {
      setLoadingCatalog(false);
    }
  }, []);

  useEffect(() => {
    void refreshCatalog();
  }, [refreshCatalog]);

  return (
    <PlatformContext.Provider
      value={{
        services,
        destinations,
        faqs,
        siteContent,
        loadingCatalog,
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
