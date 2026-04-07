# Swiggy-like Multi-Role Food Delivery App

This workspace is scaffolded as a monorepo for a food delivery platform with four roles:

- Customer
- Seller / Restaurant
- Delivery Partner
- Admin

## Structure

- `apps/api` - Node.js + Express backend with MongoDB-backed models, OTP/payment provider hooks, orders, admin commission control, and Socket.IO hooks
- `apps/admin` - React web admin panel
- `apps/mobile` - React Native mobile app with navigation and customer-facing screens

## Core Flow

1. Customer signs in with OTP.
2. Customer browses restaurants, adds products to cart, and places an order.
3. Seller receives the order, accepts or rejects it, and marks it ready.
4. Delivery partner accepts the delivery request and updates delivery status.
5. Admin reviews users, orders, revenue, and commission settings.

## Notes

- The backend now fails fast in production if `MONGODB_URI` or `JWT_SECRET` are missing.
- Set `CORS_ORIGIN` in production to restrict which frontend origins can call the API.
- The admin web app reads `VITE_API_URL` at build time.
- The mobile app reads `EXPO_PUBLIC_API_URL` at runtime/build time.
- Restaurant, product, and order data use MongoDB-backed collections through the repository layer.
- Realtime hooks are wired through Socket.IO-ready service boundaries.
- MongoDB model files, OTP provider hooks, and Razorpay payment hooks are already laid out for implementation.
- The mobile app uses React Navigation with customer browsing, order, and tracking screens.

## Production Setup

Set these values before deploying:

- API: `NODE_ENV=production`, `PORT`, `MONGODB_URI`, `JWT_SECRET`, `CORS_ORIGIN`
- Admin: `VITE_API_URL=https://your-api.example.com/api`
- Mobile: `EXPO_PUBLIC_API_URL=https://your-api.example.com/api`

Deploy targets included in the repo:

- Render blueprint: [render.yaml](render.yaml)
- Expo EAS config for APK builds: [apps/mobile/eas.json](apps/mobile/eas.json)
- Expo app manifest for Android builds: [apps/mobile/app.json](apps/mobile/app.json)

Suggested commands:

- `npm run build:api`
- `npm run build:admin`
- `npm run build:mobile`
- `npm run start:api`

Render uses the API health endpoint at `/health` and expects the API workspace to be built before start.

To deploy on Render:

1. Create a new Web Service from the repo root and point it at [render.yaml](render.yaml).
2. Set `MONGODB_URI`, `JWT_SECRET`, and `CORS_ORIGIN` in the Render environment settings.
3. Let Render run `npm install --legacy-peer-deps` and `npm run build:api`, then start with `npm run start:api`.

To build an Android APK with Expo EAS:

1. Run `npx eas-cli@latest login`.
2. Run `cd apps/mobile && npx eas-cli@latest init`.
3. Replace the `EXPO_PUBLIC_API_URL` value in [apps/mobile/eas.json](apps/mobile/eas.json) with your deployed API URL.
4. Run `cd apps/mobile && npx eas-cli@latest build -p android --profile production`.

The admin app can be previewed with `npm run preview:admin` after building.
