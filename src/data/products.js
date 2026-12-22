// Auto-selects products based on environment (test vs production)
// Uses test products if STRIPE_SECRET_KEY starts with sk_test_/rk_test_
// Uses production products if STRIPE_SECRET_KEY starts with sk_live_/rk_live_

import { products as testProducts } from "./products.test.js";
import { products as prodProducts } from "./products.production.js";
import { isLiveMode } from "../lib/stripe";

export const products = isLiveMode ? prodProducts : testProducts;
