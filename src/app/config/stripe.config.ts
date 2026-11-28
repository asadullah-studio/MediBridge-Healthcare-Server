import Stripe from "stripe";
import { envConfig } from "./envConfig";

export const stripe = new Stripe(envConfig.STRIPE_SECRET_KEY);