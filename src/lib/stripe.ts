import { STRIPE_SECRET_KEY } from "astro:env/server";
import Stripe from "stripe";

const secretKey: string = STRIPE_SECRET_KEY;

export const isLiveMode: boolean = /^(sk|rk)_live_/.test(secretKey);

export const stripe = new Stripe(secretKey, {
  apiVersion: "2025-10-29.clover",
});
