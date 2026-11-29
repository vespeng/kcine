'use client';

import { createContext, useContext } from 'react';

export interface SiteInfo {
  name: string;
}

interface SiteBranding extends SiteInfo {
  iconSrc: string;
}

const DEFAULT_SITE_BRANDING: SiteBranding = {
  iconSrc: '/logo.svg',
  name: 'KCine',
};

const SiteBrandingContext = createContext<SiteBranding>(DEFAULT_SITE_BRANDING);

export function SiteBrandingProvider({
  children,
  iconSrc,
  name,
}: {
  children: React.ReactNode;
  iconSrc: string;
  name: string;
}) {
  return (
    <SiteBrandingContext.Provider value={{ iconSrc, name }}>
      {children}
    </SiteBrandingContext.Provider>
  );
}

export function useSiteIcon(): string {
  return useContext(SiteBrandingContext).iconSrc;
}

export function useSiteInfo(): SiteInfo {
  return useContext(SiteBrandingContext);
}
