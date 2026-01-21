
export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ShippingQuote {
  courier: string;
  rate: number;
  deliveryTime: string;
  rating: number;
}
