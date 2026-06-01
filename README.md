# TGD Charge — Premium EV Charging App

Mobile-first React demo for **TGD Charge** (The Garage Doctors EV). Built with Vite, React 19, TypeScript, React Router, and Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`). Use mobile device emulation in DevTools for the best experience (max width ~430px).

## Features

- **Auth:** Splash, 3-step onboarding, sign in/up, forgot password, OTP, reset password, biometric mock
- **Home:** Hero, nearby stations, quick actions, offers, EV news
- **Stations:** Search, filters, map mockup, list view, station details
- **Booking:** 7-step flow with validation and confirmation
- **Bookings:** Upcoming / completed / cancelled, QR mock, cancel & reschedule
- **Wallet, membership, rewards, vehicles, analytics**
- **Notifications, profile, settings (light/dark/system), help center**
- **Bottom nav, glass UI, skeleton loaders, snackbars, modals**

Demo state persists in `localStorage` under `tgd-charge-app`.

## Build

```bash
npm run build
npm run preview
```
