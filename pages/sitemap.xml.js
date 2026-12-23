// /sitemap.xml (QA HS-RW-106 / 108): the site's main pages plus the active
// rental vehicles and providers. No-Index items are left out. Built on
// request and cached for an hour.

const STATIC_PATHS = [
  "/",
  "/home",
  "/about-us",
  "/help-and-support",
  "/privacy-policy",
  "/terms-and-conditions",
  "/refund-policy",
  "/cancellation-policy",
  "/shipping-policy",
  "/cookie-policy",
  "/faq",
  "/account-deletion",
];
const PAGE_SIZE = 50;
const MAX_PAGES = 40;

const escapeXml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const content = (body) => body?.content ?? body;
const isNoIndex = (item) => Number(item?.meta_data?.meta_index) === 0;

const getJson = async (url, headers) => {
  try {
    const res = await fetch(url, { headers });
    return res.ok ? content(await res.json()) : null;
  } catch {
    return null;
  }
};

// Every page of a paginated list ({ data, pagination }).
const getAll = async (url, headers) => {
  const items = [];
  for (let page = 1; page <= MAX_PAGES; page += 1) {
    const sep = url.includes("?") ? "&" : "?";
    const body = await getJson(
      `${url}${sep}offset=${page}&limit=${PAGE_SIZE}`,
      headers
    );
    const rows = Array.isArray(body?.data) ? body.data : [];
    items.push(...rows);
    const last = Number(body?.pagination?.last_page) || 1;
    if (!rows.length || page >= last) break;
  }
  return items;
};

const rentalPaths = async (baseUrl, headers) => {
  const config = await getJson(`${baseUrl}/api/v1/config`, headers);
  const lat = config?.default_location?.lat;
  const lng = config?.default_location?.lng;
  if (lat == null || lng == null) return [];
  const zone = await getJson(
    `${baseUrl}/api/v1/config/get-zone-id?lat=${lat}&lng=${lng}`,
    headers
  );
  if (!zone?.zone_id) return [];
  const zoned = { ...headers, zoneId: zone.zone_id };
  const modules = await getJson(`${baseUrl}/api/v1/module`, zoned);
  const list = Array.isArray(modules) ? modules : modules?.data ?? [];
  const rental = list.find((m) => m?.module_type === "rental");
  if (!rental) return [];
  const rentalHeaders = {
    ...zoned,
    moduleId: String(rental.id),
    module_id: String(rental.id),
  };
  const [vehicles, providers] = await Promise.all([
    getAll(
      `${baseUrl}/api/v1/rental/vehicle/search?driven_by=any`,
      rentalHeaders
    ),
    getAll(`${baseUrl}/api/v1/rental/provider/latest`, rentalHeaders),
  ]);
  return [
    ...vehicles
      .filter((v) => (v?.slug || v?.id) && !isNoIndex(v))
      .map((v) => `/rental/vehicle/${v.slug || v.id}`),
    ...providers
      .filter((p) => (p?.slug || p?.id) && !isNoIndex(p))
      .map((p) => `/rental/provider/${p.slug || p.id}`),
  ];
};

export const getServerSideProps = async ({ res }) => {
  const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || "").replace(/\/+$/, "");
  const site = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_CLIENT_HOST_URL ||
    ""
  ).replace(/\/+$/, "");
  const headers = {
    "X-software-id": 33571750,
    "X-server": "server",
    origin: process.env.NEXT_CLIENT_HOST_URL,
  };

  const dynamic = baseUrl ? await rentalPaths(baseUrl, headers) : [];
  const paths = [...new Set([...STATIC_PATHS, ...dynamic])];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map((path) => `  <url><loc>${escapeXml(`${site}${path}`)}</loc></url>`)
  .join("\n")}
</urlset>`;

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=3600, stale-while-revalidate=86400"
  );
  res.write(xml);
  res.end();
  return { props: {} };
};

const Sitemap = () => null;
export default Sitemap;
