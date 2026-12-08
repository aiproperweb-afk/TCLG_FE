export type ImageAsset = {
  src: string;
  alt: string;
};

export type SportingEvent = {
  title: string;
  date: string;
  image: ImageAsset;
  comingSoon?: boolean;
};

export type MediaCard = {
  title: string;
  description?: string;
  image: ImageAsset;
  href?: string;
};

export type TeamMember = {
  name: string;
  role: string;
  image: ImageAsset;
};

export type PackageCard = {
  title: string;
  league: string;
  dates: string;
  destination: string;
  image: ImageAsset;
};
