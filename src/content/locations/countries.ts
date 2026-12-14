/**
 * Official country names for the location pages, keyed by the page's
 * countryCode (ISO 3166-1 alpha-2, lower case). The JSON-LD Country node uses
 * these names (components/Locations/schema.ts), and validate.ts fails the
 * build if a page's countryCode is missing here.
 */
export const COUNTRY_NAMES: Record<string, string> = {
    ae: 'United Arab Emirates',
    sa: 'Saudi Arabia',
    qa: 'Qatar',
    kw: 'Kuwait',
    om: 'Oman',
    bh: 'Bahrain',
    gb: 'United Kingdom',
    ie: 'Ireland',
    us: 'United States',
    ca: 'Canada',
};
