export const parseHttpUrl = (value: string, base?: string) => {
  const url = URL.parse(value, base);

  return url && /^https?:$/.test(url.protocol) ? url : null;
};

export const parseAddress = (value: string) => {
  const address = value.trim();
  // ! Chromium accepts spaces in a host and escapes them, where other browsers refuse the address.
  const hasInvalidHost = /^(?:[a-z][a-z\d+.-]*:\/\/)?[^/?#]*\s/i.test(address);
  const isLocal = /^(?:localhost|127\.|\[::1\])/i.test(address);
  const candidate = /^[a-z][a-z\d+.-]*:\/\//i.test(address)
    ? address
    : `${isLocal ? 'http' : 'https'}://${address}`;

  return address && !hasInvalidHost ? parseHttpUrl(candidate) : null;
};

export const removeFragment = (url: string) => url.replace(/#.*$/, '');

export const getDisplayHost = (url: string) => new URL(url).host.replace(/^www\./, '');
