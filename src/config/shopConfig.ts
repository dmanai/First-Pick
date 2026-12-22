import { ShopConfig } from '../types';
import { DEMO_ART } from '../utils/placeholderArt';

/** Admin login password for the hidden /admin route. */
export const adminPassword = 'dominion123';

/**
 * SINGLE CONFIG OBJECT — Swapping this object only clones a new shop in under 10 minutes.
 *
 * Rules:
 * - Plan limits: Free = 4, Premium = 8, Gold = 16
 * - whatsapp_number is used ONLY inside https://wa.me/ links (never rendered as plain text or PNGs)
 * - No PIN, OTP, or bank details anywhere in this file
 */
export const CONFIG: ShopConfig = {
  shop_name: 'Kohima Harvest Co.',
  town: 'Kohima, Nagaland',
  whatsapp_number: '919862000000',
  shop_photo: DEMO_ART.shopLogo,
  delivery_note: 'Same-day local drop in Kohima. Dimapur & Mokokchung courier in 2 days.',
  payment_note: 'Advance or COD available. Details shared safely on WhatsApp only.',
  footer_link: 'kohima-harvest.shop',
  top_offer: 'Fresh Harvest Week — Free town delivery on 2+ jars!',
  upi_id: '',
  slip_text: 'Please share this slip inside the WhatsApp chat to confirm.',
  plan: 'Premium',
  product_limit: 8,
  items: [
    {
      id: 'raja-mircha-pickle',
      name: 'Raja Mircha Pickle',
      size: '250g jar',
      price: 280,
      photo: DEMO_ART.chilliPickle,
      in_stock: true,
    },
    {
      id: 'wild-forest-honey',
      name: 'Wild Forest Honey',
      size: '500ml bottle',
      price: 450,
      photo: DEMO_ART.nagaHoney,
      in_stock: true,
    },
    {
      id: 'bamboo-shoot-pickle',
      name: 'Bamboo Shoot Pickle',
      size: '300g jar',
      price: 240,
      photo: DEMO_ART.bambooShoot,
      in_stock: true,
    },
    {
      id: 'axone-sun-dried',
      name: 'Axone (Fermented Soy)',
      size: '200g pack',
      price: 180,
      photo: DEMO_ART.axone,
      in_stock: true,
    },
    {
      id: 'organic-black-rice',
      name: 'Organic Black Rice',
      size: '1 kg pack',
      price: 320,
      photo: DEMO_ART.blackRice,
      in_stock: true,
    },
    {
      id: 'naga-ginger-candy',
      name: 'Naga Ginger Candy',
      size: '150g pouch',
      price: 160,
      photo: DEMO_ART.gingerCandy,
      in_stock: false,
    },
    {
      id: 'wild-cardamom',
      name: 'Wild Hill Cardamom',
      size: '100g pack',
      price: 390,
      photo: DEMO_ART.cardamom,
      in_stock: true,
    },
    {
      id: 'dry-sesame-mix',
      name: 'Roasted Sesame Mix',
      size: '200g jar',
      price: 210,
      photo: DEMO_ART.sesameChutney,
      in_stock: false,
    },
  ],
};
