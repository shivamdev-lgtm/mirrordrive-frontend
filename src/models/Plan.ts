export interface IPlan {
  id: string;
  label: string;
  price: number; // in cents
  currency: string; // ISO currency code, e.g., "USD"
  features: string[];
  bandwidth_limit: number; // Bandwidth limit in GB
  is_popular?: boolean;
  pg_vendor: PGVendors;
  pg_plan_id: string;
}

export enum PGVendors {
  RazorPay = "razorpay",
  Stripe = "stripe",
  DodoPayments = "dodo",
}

export class Plan implements IPlan {
  id: string;
  label: string;
  /** in cents */
  price: number;
  /** ISO currency code, e.g., "USD" */
  currency: string;
  features: string[];
  bandwidth_limit: number; // Bandwidth limit in GB
  is_popular?: boolean;
  pg_vendor: PGVendors;
  pg_plan_id: string;

  constructor(data: IPlan) {
    this.id = data.id;
    this.label = data.label;
    this.price = data.price;
    this.currency = data.currency;
    this.features = data.features;
    this.bandwidth_limit = data.bandwidth_limit;
    this.is_popular = data.is_popular;
    this.pg_vendor = data.pg_vendor;
    this.pg_plan_id = data.pg_plan_id;
  }
}
