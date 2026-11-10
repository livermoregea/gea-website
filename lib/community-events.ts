import { junctionStemNight, ropDinner, type AcademyActivity } from "@/lib/academy-photos";

type CommunityEvent = {
  slug: string;
  title: string;
  activity: AcademyActivity;
  thanks?: { message: string; name: string; url: string };
};

export const communityEvents: CommunityEvent[] = [
  {
    slug: "junction-stem-night",
    title: "Junction STEM Night",
    activity: junctionStemNight,
    thanks: {
      message: "Thank you to Pillars of Tech for inviting GEA to Junction STEM Night and giving our students the opportunity to share hands-on engineering with local kids and families.",
      name: "Pillars of Tech",
      url: "https://www.pillarsoftech.org/",
    },
  },
  {
    slug: "rop-dinner",
    title: "12th annual ROP dinner",
    activity: ropDinner,
  },
];

export function getCommunityEvent(slug: string) {
  return communityEvents.find(event => event.slug === slug);
}
