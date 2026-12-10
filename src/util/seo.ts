// Pages that search engines should show. Every other page gets `noindex`
// and stays out of the sitemap.
export const indexablePages = ["/", "/sluzby/", "/galerie/", "/kontakt/"];

export const isIndexable = (pathname: string): boolean =>
  indexablePages.includes(pathname.replace(/\/?$/, "/"));

export const business = {
  name: "ALETO autosklo servis",
  alternateName: ["ALETO auto sklo servis", "Aleto autosklo"],
  telephone: "+420731409899",
  email: "aletoautosklo@seznam.cz",
  streetAddress: "Ochoz 61",
  addressLocality: "Ochoz u Konice",
  latitude: 49.5981017,
  longitude: 16.9170522,
  areaServed: ["Konice", "Prostějov", "Olomouc", "Přerov"],
  sameAs: [
    "https://www.facebook.com/share/1FDXn4LaW8/",
    "https://www.instagram.com/aletoservis",
    "https://www.tiktok.com/@aleto.servis",
  ],
};
