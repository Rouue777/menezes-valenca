export type NavigationItem = {
  label: string;
  href: `#${string}`;
};

export type PracticeArea = {
  id: string;
  number: string;
  title: string;
  description: string;
  topics: string[];
};

export type MethodStep = {
  number: string;
  title: string;
  description: string;
};

export type Professional = {
  id: string;
  name: string | null;
  role: string | null;
  registration: string | null;
  bio: string | null;
  image: string | null;
  imageAlt: string | null;
};

export type Insight = {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  href: string | null;
  image: string | null;
  imageAlt: string | null;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type ContactChannel = {
  id: string;
  label: string;
  value: string | null;
  href: string | null;
};

export type SiteContact = {
  whatsapp: ContactChannel;
  phone: ContactChannel;
  email: ContactChannel;
  address: ContactChannel;
  cityState: string | null;
  schedule: string | null;
};
