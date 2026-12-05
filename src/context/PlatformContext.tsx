import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import {
  getDestinationsCatalog,
  getFaqsCatalog,
  getServicesCatalog,
  getSiteContentCatalog,
} from '../lib/clientStore.ts';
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

function toContentMap(items: SiteContentRecord[]): Record<string, string> {
  return items.reduce<Record<string, string>>((acc, item) => {
    acc[item.key] = item.value;
    return acc;
  }, {});
}

const PlatformContext = createContext<PlatformContextValue>({
  services: [],
  destinations: [],
  faqs: [],
  siteContent: {},
  loadingCatalog: false,
  refreshCatalog: async () => {},
});

export function PlatformProvider({ children }: { children: ReactNode }) {
  const [services, setServices] = useState<ServicePageData[]>(() => getServicesCatalog(false));
  const [destinations, setDestinations] = useState<DestinationPageData[]>(() =>
    getDestinationsCatalog(false),
  );
  const [faqs, setFaqs] = useState<FaqRecord[]>(() => getFaqsCatalog());
  const [siteContent, setSiteContent] = useState<Record<string, string>>(() =>
    toContentMap(getSiteContentCatalog()),
  );

  const refreshCatalog = useCallback(async () => {
    setServices(getServicesCatalog(false));
    setDestinations(getDestinationsCatalog(false));
    setFaqs(getFaqsCatalog());
    setSiteContent(toContentMap(getSiteContentCatalog()));
  }, []);

  return (
    <PlatformContext.Provider
      value={{
        services,
        destinations,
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
