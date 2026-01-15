# Analog Guard - Investor Relations Website

## Overview
Professional investor relations website for Analog Guard®, Signal Advance Inc.'s quantum-resistant encryption platform. Targets investors and strategic partners by showcasing breakthrough physics-based encryption technology, patent portfolio, government engagement, and market opportunity.

**Stock Ticker:** OTC: SIGL  
**Stage:** Pre-commercial development  
**Design Aesthetic:** Futuristic "Deep Technical Blue" with Quantum Teal accents

## Recent Changes

### January 15, 2026
- **Content Enhancement:** Populated all pages with validated facts from official shareholder documents:
  - 2025 Company Update (NSF proposal, Congressional meetings, AI assessment)
  - 2026 Material Event Report (Analog Guard, Inc. subsidiary formation)
  - 2023 Company Update (PLTNM technology, global patents)
  - Executive Summary 2021 (leadership bios, market data)

- **News Page:** Added announcements for:
  - Analog Guard, Inc. subsidiary formation (January 2, 2026)
  - NSF proposal submission for non-dilutive funding
  - Congressional meetings with Pete Sessions (TX) and Don Bacon (NE)

- **Solutions Page:** Expanded to include:
  - Blockchain Security (wallets, node communication, oracle data)
  - IoT & Sensor Networks (connected cars, medical devices, smart grid)
  - Defense & Government (military communications, satellite systems)
  - Financial Services (trading, banking, compliance)

- **Database:** Added PostgreSQL backend for contact form submissions

## Architecture

### Frontend
- **Framework:** React + Vite
- **Routing:** wouter
- **Styling:** Tailwind CSS with custom dark theme
- **UI Components:** shadcn/ui (Radix primitives)
- **State:** TanStack Query for API calls

### Backend
- **Server:** Express.js
- **Database:** PostgreSQL with Drizzle ORM
- **API:** REST endpoints for contact form

### Pages
- `/` - Home (hero, strategic highlights, differentiators)
- `/how-it-works` - Technology explanation (NGD, PLTNM, AI assessment)
- `/solutions` - Solution categories (6 verticals)
- `/use-cases` - Industry applications
- `/team` - Leadership profiles
- `/news` - Company announcements
- `/contact` - Investor inquiry form

## Key Technology Claims (From Shareholder Documents)

### Patent Portfolio
- **US Patent 12,126,720:** Signal Protection and Retrieval by Non-Linear Analog Modulation
- **International PCT:** PCT/US2024/022278
- **Continuation Applications:** 18/922,304, 19/220,451
- **Global Coverage:** China (2012), US (2013), Mexico (2014), Europe (2017 - FR, DE, IE, IT, ES, CH, UK), India (2019)

### PLTNM Technology
- Phase-Linked Temporal Non-Linear Modulation
- Exploits Negative Group Delay physics phenomenon
- Hardware-level encryption at physical layer (Layer 1)

### AI Assessment Results (Per 2025 Update)
- AI attacks face exponential difficulty due to increased entropy and nonlinear feedback
- Quantum decryption hindered by true randomness and multi-key variation
- Side-channel vulnerabilities mitigated through physical signal modulation

### Federal Engagement
- Private meetings with Congressmen Pete Sessions (TX) and Don Bacon (NE)
- NSF seed funding proposal submitted (non-dilutive)
- Defense, government, and critical infrastructure focus

## User Preferences
- CTAs should be "Contact Us" / "Partner with Us" (not "Request Demo")
- Target audience: Sophisticated investors, not customers
- Tone: Professional, technical but accessible, futuristic

## Development Notes
- Contact form submits to `/api/contact` and stores in PostgreSQL
- Images generated via AI for hero backgrounds and concept art
- Leadership photos sourced from signaladvance.com
