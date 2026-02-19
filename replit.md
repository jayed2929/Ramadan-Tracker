# Ramadan Tracker

## Overview
A responsive React (Vite) web app that shows Sehri (Suhoor) and Iftar times for a user's district by fetching data from the AlAdhan Prayer Times API. Includes a 30-day Ramadan task tracker for Quran, Zikr, Tahajjud, and Sadaqah.

## Architecture
- **Frontend**: React + Vite + Tailwind CSS + shadcn/ui components
- **Backend**: Express server with proxy API route for AlAdhan API
- **Storage**: localStorage for user data, task progress, and prayer times cache
- **Theme**: Dark/Light mode with purple gradient backgrounds and glassmorphism design

## Key Features
- Form page to collect user name, district, country, and start date
- Dashboard with Sehri/Iftar times fetched from AlAdhan API
- 30-day task tracker with checkboxes for Quran, Zikr, Tahajjud, Sadaqah
- Progress tracking with percentage
- Current day highlighting
- Persistent data via localStorage

## Project Structure
- `client/src/pages/form-page.tsx` - Form page for user input
- `client/src/pages/main-page.tsx` - Main dashboard with prayer times and task grid
- `client/src/components/glass-card.tsx` - Reusable glassmorphism card component
- `client/src/components/tasks-grid.tsx` - 30-day task tracker grid
- `client/src/components/theme-toggle.tsx` - Light/dark mode toggle
- `client/src/lib/theme-context.tsx` - Theme context provider
- `client/src/lib/storage.ts` - localStorage utilities
- `server/routes.ts` - API proxy route for AlAdhan prayer times

## API
- `GET /api/timings?city=X&country=Y&date=YYYY-MM-DD` - Proxies to AlAdhan API and returns sehri/iftar times

## Ramadan Start Date
- Default: 2026-02-19
