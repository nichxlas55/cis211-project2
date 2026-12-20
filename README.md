# Root & Bloom Plant Co. — CIS 211 Project #2

This repository contains a fictional student demonstration website, not an operating business.

## Purpose and Audience
Root & Bloom Plant Co. is a fictional neighborhood plant shop designed for apartment dwellers, college students, and first-time plant owners looking for low-light, pet-safe, and easy-care indoor plants and starter kits.

## Pages
- `index.html`: Business introduction, highlights, links to Products and Contact, and a plant showcase image.
- `products.html`: Four named plants/care kits with fictional sample prices, plus both student-written JavaScript features.
- `about.html`: Business story, target audience, three core values, a care image, and an external ASPCA plant-safety link.
- `contact.html`: Fictional weekly hours table and a labeled local-only demo inquiry form.

## JavaScript Features (`script.js`)
1. **Plant Category Filter (`products.html`)**: Filters offerings by care trait (`All`, `Low-Light`, `Pet-Safe`, `Care Kits`, and a no-results test option) and updates the live status text.
2. **Sample Bundle Estimator (`products.html`)**: Lets visitors select an item and enter a quantity, validates against empty/zero/negative/non-integer values, and shows a clearly labeled fictional sample estimate.

## Live Site
https://nichxlas55.github.io/cis211-project2/index.html

## Assets and Credits
- The two PNG illustrations are from Pexels(https://www.pexels.com/photo/potted-plants-on-a-shelf-2977272/) and Walmart(https://www.walmart.com/ip/Galvanized-Metal-Watering-Can-for-Indoor-Outdoor-Plants-Small-Garden-Watering-Pot-with-Long-Spout-for-Succulents-Flowers-Bonsai-Black-One-Size/20252762113) and `assets/form-demo.js` was supplied with the CIS 211 course materials and is documented in `assets/CREDITS.txt`.

## Demo Form & Scope Limitations
The contact form uses the supplied `assets/form-demo.js` helper to validate locally and prevent real submission. No messages are sent, no orders or bookings are created, and all prices and hours are fictional.
