\# Dominion WA First - WhatsApp-First Shop Template



A WhatsApp-first mini shop. No login. No cart. No payment gateway.

Customer picks products > sends order on WhatsApp > pays on UPI > tracks order.



Live demo: https://dominionwafirst.vercel.app



\## How to reuse for a new shop (5 minutes)



1\. Download this repo: Code > Download ZIP, or `git clone`

2\. Open it in VS Code

3\. Edit ONLY 1 file: `src/config/shopConfig.ts`

&#x20;  - Shop name, WhatsApp number, UPI ID

&#x20;  - Products, prices, images

&#x20;  - Delivery charge, free delivery limit

&#x20;  - Tracker steps

4\. Run locally: `npm install` then `npm run dev`

5\. Deploy: Push to GitHub > Import in Vercel > Deploy



\## How it works



\- \*\*Shop:\*\* Mini Catalog + Quantity + Order Slip

\- \*\*Order:\*\* Builds a WhatsApp message, opens wa.me with full order text

\- \*\*Pay:\*\* Shows UPI ID, customer pays in GPay / PhonePe / Paytm

\- \*\*Track:\*\* Customer enters Order ID / Phone, sees status: Received > Packed > Shipped > Delivered



\## Tech



React + Vite + Tailwind CSS. Deploys on Vercel. No backend, no database.

