import { reviewsListSchema, type Review } from "@/lib/validation";

/**
 * Real Fiverr client reviews from PORTFOLIO_PROMPT.md Section 2.
 * Kept word for word, including exact spelling and punctuation.
 */
const rawReviews: Review[] = [
  {
    id: "jmalikjr1",
    client: "jmalikjr1",
    country: "United States",
    rating: 5,
    text: "Great experience! Very professional, responsive, and easy to work with. The final result was exactly what I needed and delivered with great quality. Highly recommend!",
    repeatClient: false,
    featuredOnHome: true,
  },
  {
    id: "hsenergy",
    client: "HSEnergy",
    country: "United Kingdom",
    rating: 5,
    text: "Great work again from Ariful. We have used Ariful previously as he is continually consistent with the high quality of work delivered.",
    repeatClient: true,
    featuredOnHome: true,
  },
  {
    id: "rivern123",
    client: "rivern123",
    country: "United Kingdom",
    rating: 5,
    text: "Exceeded expectations, very fast delivery and just what I was looking for. Highly recommend !",
    repeatClient: false,
    featuredOnHome: true,
  },
  {
    id: "roman-dann",
    client: "Roman Dann",
    country: "United States",
    rating: 5,
    text: "this guy is amazing! He knows his stuff with landing pages and website. I will definitely use him again! thank you my friend",
    repeatClient: false,
    featuredOnHome: true,
  },
  {
    id: "conversion-go",
    client: "Conversion Go",
    country: "Germany",
    rating: 5,
    text: "thank you so much! like always you did a great job!",
    repeatClient: true,
    featuredOnHome: true,
  },
  {
    id: "mdrep411",
    client: "mdrep411",
    rating: 5,
    text: "Second job in a row. On time and well done. For me, it's all about trust, good work ethic, and great skills, and Ari has all 3. I highly recommend him. He's my go-to guy.",
    repeatClient: true,
    featuredOnHome: true,
  },
  {
    id: "taxxpress406",
    client: "taxxpress406",
    rating: 5,
    text: "He was the most honest, knowledgeable, kind and helpful person. If you don't know about websites he is the best for you.",
    repeatClient: false,
    featuredOnHome: false,
  },
  {
    id: "melodiva100",
    client: "melodiva100",
    rating: 5,
    text: "Coderarif did a perfect job migrating the website to the new host.",
    repeatClient: false,
    featuredOnHome: false,
  },
  {
    id: "haval",
    client: "Haval",
    country: "Canada",
    rating: 5,
    text: "Excellent work on a small CSS issue I had. Thank you!",
    repeatClient: false,
    featuredOnHome: false,
  },
  {
    id: "itsonechinon",
    client: "itsonechinon",
    country: "United States",
    rating: 5,
    text: "Went above and beyond!",
    repeatClient: false,
    featuredOnHome: false,
  },
  {
    id: "gekko-photonics",
    client: "gekko_photonics",
    country: "Poland",
    rating: 5,
    text: "Thank you! it is a second and not last cooperation!",
    repeatClient: true,
    featuredOnHome: false,
  },
];

export const reviews: Review[] = reviewsListSchema.parse(rawReviews);
