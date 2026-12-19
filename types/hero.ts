import type { Id, ISODateString } from "./common";

export interface HeroImage {
  url: string;
  publicId: string;
  type: string;
}

export interface HeroButton {
  text: string;
  href: string;
}

export interface Hero {
  id: Id;
  title: string;
  subtitle: string;
  image: HeroImage;
  button: HeroButton;
  order: number;
  isActive: boolean;
  startAt: ISODateString | null;
  endAt: ISODateString | null;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface CreateHeroInput {
  title: string;
  subtitle: string;
  buttonText: string;
  buttonHref: string;
  order?: number;
  isActive?: boolean;
  startAt?: ISODateString | null;
  endAt?: ISODateString | null;
  image: File;
}

export interface UpdateHeroInput {
  title: string;
  subtitle: string;
  buttonText: string;
  buttonHref: string;
  order?: number;
  isActive?: boolean;
  startAt?: ISODateString | null;
  endAt?: ISODateString | null;
  image?: File;
}

export interface HeroSummary {
  id: Id;
  title: string;
  subtitle: string;
  image: HeroImage;
  button: HeroButton;
  order: number;
  isActive: boolean;
}
