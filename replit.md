# Ramadan Tracker

## Overview
A responsive React (Vite) web app that shows Sehri and Iftar times for 6 Bangladeshi cities using hardcoded data from an official schedule. Includes a single-day Ramadan task tracker for Quran, Zikr, Tahajjud, and Sadaqah with a progress bar.

## Architecture
- **Frontend**: React + Vite + Tailwind CSS + shadcn/ui components
- **Backend**: Express server with Supabase integration for user tracking
- **Storage**: localStorage for user data and task progress; Supabase for analytics tracking
- **Theme**: Dark/Light mode with purple gradient backgrounds and glassmorphism design

## Key Features
- Form page to collect user name, city (dropdown: Chattogram, Dhaka, Cox's Bazar, Comilla, Barishal, Rangpur), and date
- Dashboard with Sehri/Iftar times from hardcoded data (sourced from official Bangladesh schedule)
- Single-day task tracker with checkboxes for Quran, Zikr, Tahajjud, Sadaqah
- Progress bar with percentage for task completion
- Times displayed in 12-hour format (AM/PM)
- Persistent data via localStorage
- User tracking: logs name and selected city to Supabase 'users' table (columns: id, Name, District)
- Zakat Calculator: computes 2.5% zakat on net wealth (assets - liabilities) with gold/silver nisab threshold, saves calculations to localStorage per district
- Sehri Niyat page: displays Arabic niyat text with Bangla meaning (Hind Siliguri font)
- Iftar Dua page: displays Arabic dua text with Bangla meaning (Hind Siliguri font)
- Friday detection: shows "Read Sura Kahf" instead of "Read Quran" on Fridays

## Project Structure
- `client/src/pages/form-page.tsx` - Form page with name input, city dropdown, and date picker
- `client/src/pages/main-page.tsx` - Dashboard with prayer times and task checkboxes + progress bar
- `client/src/pages/zakat-calculator.tsx` - Zakat Calculator with asset/liability inputs, nisab selection, result display, and saved history
- `client/src/pages/sehri-dua.tsx` - Sehri Niyat page with Arabic text and Bangla meaning
- `client/src/pages/iftar-dua.tsx` - Iftar Dua page with Arabic text and Bangla meaning
- `client/src/lib/prayer-times.ts` - Hardcoded prayer times data for 30 days x 6 cities
- `client/src/lib/storage.ts` - localStorage utilities
- `client/src/components/glass-card.tsx` - Reusable glassmorphism card component
- `client/src/components/theme-toggle.tsx` - Light/dark mode toggle
- `client/src/lib/theme-context.tsx` - Theme context provider
- `server/routes.ts` - Express server routes (POST /api/track-user saves to Supabase)

## Supported Cities
Chattogram, Dhaka, Cox's Bazar, Comilla, Barishal, Rangpur

## Ramadan 2026 Date Range
- Feb 19 (Day 1) through Mar 20 (Day 30)
