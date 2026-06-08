import { ReactNode } from "react";

export interface Feature {
  icon: ReactNode;
  title: string;
  desc: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  rating: number;
}

export interface Stat {
  value: string;
  label: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  desc: string;
  features: string[];
  popular: boolean;
}
