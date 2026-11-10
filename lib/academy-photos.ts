export type AcademyPhoto = { src: string; alt: string };
export type AcademyActivity = {
  id: string;
  label: string;
  title: string;
  description: string;
  photos: AcademyPhoto[];
};

function photo(group: string, number: number, alt: string): AcademyPhoto {
  return { src: `/images/activities/${group}-${number}.webp`, alt };
}

export const residentialPlanning: AcademyActivity = {
  id: "residential-planning",
  label: "Junior year · Guest speaker activity",
  title: "Designing a neighborhood that works.",
  description: "Juniors explored zoning and residential design in a guest speaker activity, thinking through how homes, bus stops, and parking fit together. The challenge connected Civil Engineering & Architecture coursework to the decisions that shape a neighborhood.",
  photos: [
    photo("residential-planning", 3, "A GEA student arranging a residential neighborhood plan on a classroom table"),
    photo("residential-planning", 1, "GEA juniors presenting their neighborhood designs to the class"),
    photo("residential-planning", 2, "Three GEA juniors discussing a residential planning design at the front of the classroom"),
  ],
};

export const downtownArchitecture: AcademyActivity = {
  id: "downtown-architecture",
  label: "Junior year · Downtown Livermore walking tour",
  title: "Architecture, right outside the classroom.",
  description: "Downtown Livermore’s rich history gives juniors a place to spot different architectural styles in person. On a walking tour, students looked closely at local buildings and connected the details they found to their Civil Engineering & Architecture studies.",
  photos: [
    photo("downtown-architecture", 1, "GEA students gathered along a downtown Livermore sidewalk during an architecture walking tour"),
    photo("downtown-architecture", 2, "GEA students posing together in front of a colorful downtown Livermore mural"),
    photo("downtown-architecture", 3, "GEA juniors examining a building along their downtown Livermore walking tour"),
    photo("downtown-architecture", 4, "Students gathered beside a historic building to study its architectural details"),
  ],
};

export const seniorCapstone: AcademyActivity = {
  id: "senior-capstone",
  label: "Senior year · Engineering capstone",
  title: "Real tools. Hands-on problem solving.",
  description: "Senior capstone projects take many forms, with students turning their ideas into physical builds. Access to tools such as 3D printers, sanders, and circular saws gives students opportunities to prototype, shape materials, test their designs, and keep improving their work.",
  photos: [
    photo("senior-capstone", 1, "GEA seniors collaborating on a hands-on capstone build at a classroom workbench"),
    photo("senior-capstone", 2, "A GEA senior positioning a wooden panel at an outdoor worktable"),
    photo("senior-capstone", 3, "A GEA senior using a circular saw to cut a panel for a capstone project"),
    photo("senior-capstone", 4, "Two GEA seniors working together on a capstone build outside the classroom"),
    photo("senior-capstone", 5, "A GEA senior using a handheld power tool to work on a wooden project"),
    photo("senior-capstone", 6, "Two GEA students beside the classroom’s enclosed fabrication equipment"),
    photo("senior-capstone", 7, "GEA seniors working with a wooden assembly and tools at a classroom table"),
  ],
};

export const junctionStemNight: AcademyActivity = {
  id: "junction-stem-night",
  label: "Community outreach · Junction STEM Night",
  title: "An index card. A boat. A little engineering.",
  description: "GEA’s vice presidents, 10th grade representatives, and secretary volunteered at the academy’s booth at Junction STEM Night, leading an index card boat challenge. Kids built boats from index cards, then tested how many marbles their designs could hold. One young builder’s boat held 35 marbles!",
  photos: [
    photo("junction-stem-night", 2, "GEA volunteers helping children test index card boats in pink water trays at Junction STEM Night"),
    photo("junction-stem-night", 1, "Families and volunteers gathering in a classroom for Junction STEM Night"),
    photo("junction-stem-night", 3, "Children and GEA volunteers gathered around the index card boat testing station"),
    photo("junction-stem-night", 4, "GEA volunteers posing together beside the boat activity table"),
  ],
};

export const ropDinner: AcademyActivity = {
  id: "rop-dinner",
  label: "Beyond the classroom · 12th annual ROP dinner",
  title: "Connections that open doors.",
  description: "GEA students attended the 12th annual ROP dinner at Granada High School to learn how human connections can strengthen the academy and create future opportunities. Events like this give students a chance to learn from others, exchange ideas, and bring new perspectives back to GEA.",
  photos: [
    photo("rop-dinner", 2, "GEA students posing together outside the ROP dinner at Granada High School"),
    photo("rop-dinner", 1, "GEA students gathered at their table during the ROP dinner"),
  ],
};
