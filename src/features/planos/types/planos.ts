export type Plan = {
  name: string;
  amount: string;
  unit: string;
  period: string;
  renewal: string;
  tagline: string;
  description: string;
};

export type CompareRow = {
  label: string;
  values: string[];
  highlight?: boolean;
};

export type NextLink = {
  href: string;
  label: string;
};
