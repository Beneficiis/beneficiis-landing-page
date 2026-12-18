export type Plan = {
  name: string;
  amount: string;
  unit: string;
  period: string;
  renewal: string;
  tagline: string;
  description: string;
};

export type PlanSource = Omit<Plan, "period" | "renewal"> & {
  duration: string;
  autoRenewal: boolean;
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
