import { browser } from 'wxt/browser';

const isIpAddress = (hostname: string) => hostname.startsWith('[') || /^\d+(?:\.\d+){3}$/.test(hostname);

export const getSiteOrigins = (url: string) => {
  const hostname = new URL(url).hostname.replace(/^www\./, '');

  return [
    isIpAddress(hostname) ? `*://${hostname}/*` : `*://*.${hostname}/*`,
  ];
};

export const hasAccess = (origins: string[]) => browser.permissions.contains({
  origins,
});

export const requestAccess = (origins: string[]) => browser.permissions.request({
  origins,
});
