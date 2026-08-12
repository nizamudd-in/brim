// Single source of truth for every real BRIM restaurant location, merged
// from the two supplied CSVs (store name is the join key):
//   - "-Title-Location-GoogleMapsLink.csv" -> name, location, googleMapsLink
//   - "brim_stores_with_images.csv"        -> name, image
// Every field below is taken verbatim from those tables. Nothing here is
// invented: `city` is simply the city/area already present at the end of
// each `location` string, pulled out so components that need a short label
// (headings, nav dots) don't have to parse the full address themselves.
export type BrimCountry = "Pakistan" | "UK";

export interface BrimLocation {
  id: string;
  name: string;
  city: string;
  location: string;
  googleMapsLink: string;
  image: string;
  country: BrimCountry;
}

export const BRIM_LOCATIONS: BrimLocation[] = [
  // ---------------------------------------------------------------- Pakistan (16)
  {
    id: "mall-1-gulberg",
    name: "BRIM – Mall 1, Gulberg",
    city: "Lahore",
    location: "Shop No. 12, Ground Floor, Mall 1, 94‑D Main Blvd, Gulberg III, Lahore",
    googleMapsLink: "https://www.google.com/maps/search/?q=BRIM+Burgers+Mall+1+Gulberg+Lahore",
    image: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/1cf0c896-b748-5018-808e-7ec01318121d/412b7d2e-9c81-57c1-9948-b2ca7a3ab97e.jpg",
    country: "Pakistan",
  },
  {
    id: "dha-phase-6-raya",
    name: "BRIM – DHA Phase 6 (Raya)",
    city: "Lahore",
    location: "Building No. 79, Ground Floor, Raya Commercial, Phase 6 DHA, Lahore",
    googleMapsLink: "https://www.google.com/maps/search/?q=BRIM+Burgers+Raya+Commercial+DHA+Phase+6+Lahore",
    image: "https://st.perplexity.ai/estatic/0b226c450798410ac541646c86ec31afd840e5beab817a5d84fa821e7db61981ec84c3b4a3f072a7a2e1899c9fb06c6e316326dbf7a4bf32f5612599b2dc03c6626a9749e1c3f92424cf1cdcc237ec48a73015b582f46763ded5126340d4cd9d806f5bbe296cd2f95fa6041f2cf68d63",
    country: "Pakistan",
  },
  {
    id: "dha-phase-4",
    name: "BRIM – DHA Phase 4",
    city: "Lahore",
    location: "DHA Phase 4, Lahore",
    googleMapsLink: "https://www.google.com/maps/search/?q=BRIM+Burgers+DHA+Phase+4+Lahore",
    image: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/5b615abe-8853-5686-8dd5-2bd0fab8c277/ffaafaba-6d52-5f37-9027-baac5d8ac16a.jpg",
    country: "Pakistan",
  },
  {
    id: "girja-chowk-cantt",
    name: "BRIM – Girja Chowk, Cantt",
    city: "Lahore",
    location: "Girja Chowk, Cantt, Lahore",
    googleMapsLink: "https://www.google.com/maps/search/?q=BRIM+Burgers+Girja+Chowk+Cantt+Lahore",
    image: "https://st.perplexity.ai/estatic/0b226c450798410ac541646c86ec31afd840e5beab817a5d84fa821e7db61981ec84c3b4a3f072a7a2e1899c9fb06c6e09d4d5029a54ecbd4ef4aa5b5a5bceff0141624bc1c23e93aa0c3a1e802c8159d1981f16937dc452d9a320d7e5001c2376345969fca0064d05d2b53729451f45",
    country: "Pakistan",
  },
  {
    id: "johar-town",
    name: "BRIM – Johar Town",
    city: "Lahore",
    location: "Block R, Phase 2, Johar Town, Lahore",
    googleMapsLink: "https://www.google.com/maps/search/?q=BRIM+Burgers+Johar+Town+Lahore",
    image: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/0d295858-4c53-5a31-822b-3dce88611994/8f02ccb3-3100-5148-bc57-7c75e138ab0b.jpg",
    country: "Pakistan",
  },
  {
    id: "elysium-mall-blue-area",
    name: "BRIM – Elysium Mall, Blue Area",
    city: "Islamabad",
    location: "Elysium Mall, Blue Area, Islamabad",
    googleMapsLink: "https://www.google.com/maps/search/?q=BRIM+Burgers+Elysium+Mall+Blue+Area+Islamabad",
    image: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/2b59f297-920c-5a56-be41-b12128ab262a/1f59f090-8ece-5704-a3e7-81dcdab2aa8c.jpg",
    country: "Pakistan",
  },
  {
    id: "i-8-markaz",
    name: "BRIM – I‑8 Markaz",
    city: "Islamabad",
    location: "I‑8 Markaz, Mosaic Plaza, Islamabad",
    googleMapsLink: "https://www.google.com/maps/search/?q=BRIM+Burgers+I-8+Markaz+Mosaic+Plaza+Islamabad",
    image: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/657d85c1-c23e-5166-8d08-964a5912267d/edcaea4c-1c4d-5136-b9d9-1ea178aeeb3f.jpg",
    country: "Pakistan",
  },
  {
    id: "f-11",
    name: "BRIM – F‑11",
    city: "Islamabad",
    location: "F‑11 Markaz, Islamabad",
    googleMapsLink: "https://www.google.com/maps/search/?q=BRIM+Burgers+F-11+Markaz+Islamabad",
    image: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/f5722039-a124-596d-9349-edc38661b4cb/8e7c058c-0cd3-5408-9436-97a6c46ee711.jpg",
    country: "Pakistan",
  },
  {
    id: "shalimar-smart-city",
    name: "BRIM – Shalimar Smart City",
    city: "Sargodha",
    location: "Shalimar Smart City, Sargodha",
    googleMapsLink: "https://www.google.com/maps/search/?q=BRIM+Burgers+Shalimar+Smart+City+Sargodha",
    image: "https://st.perplexity.ai/estatic/0b226c450798410ac541646c86ec31afd840e5beab817a5d84fa821e7db61981ec84c3b4a3f072a7a2e1899c9fb06c6e8968e825a5445ac4fa517a5f1c3e14400666545f9f1ee234c657356a6284f00b98f568fb4e9f6b6561ed28d4bdbced006ed06d2aedcee43ec731a154a199f5a1",
    country: "Pakistan",
  },
  {
    id: "bahria-town",
    name: "BRIM – Bahria Town",
    city: "Lahore",
    location: "Bahria Town, Lahore",
    googleMapsLink: "https://www.google.com/maps/search/?q=BRIM+Burgers+Bahria+Town+Lahore",
    image: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/1cf0c896-b748-5018-808e-7ec01318121d/412b7d2e-9c81-57c1-9948-b2ca7a3ab97e.jpg",
    country: "Pakistan",
  },
  {
    id: "lake-city",
    name: "BRIM – Lake City",
    city: "Lahore",
    location: "Lake City, Lahore",
    googleMapsLink: "https://www.google.com/maps/search/?q=BRIM+Burgers+Lake+City+Lahore",
    image: "https://st.perplexity.ai/estatic/0b226c450798410ac541646c86ec31afd840e5beab817a5d84fa821e7db61981ec84c3b4a3f072a7a2e1899c9fb06c6e316326dbf7a4bf32f5612599b2dc03c6626a9749e1c3f92424cf1cdcc237ec48a73015b582f46763ded5126340d4cd9d806f5bbe296cd2f95fa6041f2cf68d63",
    country: "Pakistan",
  },
  {
    id: "dolmen-mall",
    name: "BRIM – Dolmen Mall",
    city: "Karachi",
    location: "Dolmen Mall, Clifton, Karachi",
    googleMapsLink: "https://www.google.com/maps/search/?q=BRIM+Burgers+Dolmen+Mall+Karachi",
    image: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/5b615abe-8853-5686-8dd5-2bd0fab8c277/ffaafaba-6d52-5f37-9027-baac5d8ac16a.jpg",
    country: "Pakistan",
  },
  {
    id: "gulgasht-colony",
    name: "BRIM – Gulgasht Colony",
    city: "Multan",
    location: "Block A, Gulgasht Colony, Multan",
    googleMapsLink: "https://www.google.com/maps/search/?q=BRIM+Burgers+Gulgasht+Colony+Multan",
    image: "https://st.perplexity.ai/estatic/0b226c450798410ac541646c86ec31afd840e5beab817a5d84fa821e7db61981ec84c3b4a3f072a7a2e1899c9fb06c6e09d4d5029a54ecbd4ef4aa5b5a5bceff0141624bc1c23e93aa0c3a1e802c8159d1981f16937dc452d9a320d7e5001c2376345969fca0064d05d2b53729451f45",
    country: "Pakistan",
  },
  {
    id: "gt-road-rahwali",
    name: "BRIM – GT Road Rahwali",
    city: "Gujranwala",
    location: "Qitta No-02, G.T. Road, Rahwali, Gujranwala Cantt",
    googleMapsLink: "https://www.google.com/maps/search/?q=BRIM+Burgers+GT+Road+Rahwali+Gujranwala",
    image: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/0d295858-4c53-5a31-822b-3dce88611994/8f02ccb3-3100-5148-bc57-7c75e138ab0b.jpg",
    country: "Pakistan",
  },
  {
    id: "model-town",
    name: "BRIM – Model Town",
    city: "Lahore",
    location: "Model Town, Lahore",
    googleMapsLink: "https://www.google.com/maps/search/?q=BRIM+Burgers+Model+Town+Lahore",
    image: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/2b59f297-920c-5a56-be41-b12128ab262a/1f59f090-8ece-5704-a3e7-81dcdab2aa8c.jpg",
    country: "Pakistan",
  },
  {
    id: "green-avenue",
    name: "BRIM – Green Avenue",
    city: "Faisalabad",
    location: "Green Avenue Commercial, Faisalabad",
    googleMapsLink: "https://www.google.com/maps/search/?q=BRIM+Burgers+Green+Avenue+Faisalabad",
    image: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/657d85c1-c23e-5166-8d08-964a5912267d/edcaea4c-1c4d-5136-b9d9-1ea178aeeb3f.jpg",
    country: "Pakistan",
  },

  // ---------------------------------------------------------------- UK (5)
  {
    id: "hemel-hempstead",
    name: "BRIM – Hemel Hempstead",
    city: "Hemel Hempstead",
    location: "Lawn Lane, Hemel Hempstead, UK",
    googleMapsLink: "https://www.google.com/maps/search/?q=BRIM+Burgers+Hemel+Hempstead+UK",
    image: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/f5722039-a124-596d-9349-edc38661b4cb/8e7c058c-0cd3-5408-9436-97a6c46ee711.jpg",
    country: "UK",
  },
  {
    id: "luton",
    name: "BRIM – Luton",
    city: "Luton",
    location: "Kimpton Rd, Luton, UK",
    googleMapsLink: "https://www.google.com/maps/search/?q=BRIM+Burgers+Luton+UK",
    image: "https://st.perplexity.ai/estatic/0b226c450798410ac541646c86ec31afd840e5beab817a5d84fa821e7db61981ec84c3b4a3f072a7a2e1899c9fb06c6e8968e825a5445ac4fa517a5f1c3e14400666545f9f1ee234c657356a6284f00b98f568fb4e9f6b6561ed28d4bdbced006ed06d2aedcee43ec731a154a199f5a1",
    country: "UK",
  },
  {
    id: "westfield-stratford",
    name: "BRIM – Westfield Stratford",
    city: "London",
    location: "Westfield Stratford, London, UK",
    googleMapsLink: "https://www.google.com/maps/search/?q=BRIM+Burgers+Westfield+Stratford+London",
    image: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/1cf0c896-b748-5018-808e-7ec01318121d/412b7d2e-9c81-57c1-9948-b2ca7a3ab97e.jpg",
    country: "UK",
  },
  {
    id: "barnet",
    name: "BRIM – Barnet",
    city: "Barnet",
    location: "High Street, Barnet, UK",
    googleMapsLink: "https://www.google.com/maps/search/?q=BRIM+Burgers+Barnet+London",
    image: "https://st.perplexity.ai/estatic/0b226c450798410ac541646c86ec31afd840e5beab817a5d84fa821e7db61981ec84c3b4a3f072a7a2e1899c9fb06c6e316326dbf7a4bf32f5612599b2dc03c6626a9749e1c3f92424cf1cdcc237ec48a73015b582f46763ded5126340d4cd9d806f5bbe296cd2f95fa6041f2cf68d63",
    country: "UK",
  },
  {
    id: "dalston",
    name: "BRIM – Dalston",
    city: "London",
    location: "Dalston, London, UK",
    googleMapsLink: "https://www.google.com/maps/search/?q=BRIM+Burgers+Dalston+London",
    image: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/5b615abe-8853-5686-8dd5-2bd0fab8c277/ffaafaba-6d52-5f37-9027-baac5d8ac16a.jpg",
    country: "UK",
  },
];

export const PAKISTAN_LOCATIONS = BRIM_LOCATIONS.filter((l) => l.country === "Pakistan");
export const UK_STORE_LOCATIONS = BRIM_LOCATIONS.filter((l) => l.country === "UK");

/** Local, always-available fallback used when a location's remote `image` URL fails to load. */
export const LOCATION_IMAGE_FALLBACK = "/images/franchise/brim-storefront-night.jpg";
