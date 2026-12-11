# ALBA Dental Studio — design sample

*Dentistry that feels unhurried.*

A single-page website for a modern dental clinic, built as a portfolio sample.

> **Demonstration project.** ALBA Dental Studio is a fictional clinic. Dentists, prices, reviews, ratings,
> statistics and contact details are sample content, not real claims. The before/after slider uses an
> **illustrative CSS simulation**, not real patient photographs.

## Run it

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5190
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## Design direction

Deliberately unlike the other samples in this folder (ESTARA editorial luxury, MAYURA warm retail, AXIS dark athletic):

- **Bright, calm, clinical-premium.** Porcelain background, deep ink-teal text, soft mint and sky tints, one warm
  coral accent reserved for ratings and emergencies.
- **Type:** Plus Jakarta Sans with *Instrument Serif* italics for accent words, which feels friendly rather than corporate.
- **Soft geometry:** large radii, pill controls, arched hero portrait, floating glass cards, gentle shadows.

## What to show a client

1. **Hero with live availability**: a "Next available" card computed from the appointment calendar, comfort score,
   dentist avatars and Google rating.
2. **Treatments**: category tabs (arrow keys work) with animated cards, durations, starting prices and one-click booking.
3. **Before / after slider**: drag, touch or use arrow keys, across three treatment cases with outcome stats.
4. **First visit timeline**: steps drawn to scale by minutes, plus a technology bento grid.
5. **Cost & EMI estimator**: pick treatments, set tooth counts, compare pay-in-full (5% off) with 0% EMI over
   3, 6 or 12 months; EMI unlocks above ₹15,000.
6. **Dentists**: specialities, languages, working days, "Book with Dr. X" that pre-fills the booking.
7. **Reviews**: rating distribution bars, masonry cards, filter by treatment.
8. **FAQ, emergency strip, opening hours with today highlighted and live open/closed status.**
9. **4-step booking flow**: treatment → dentist (only specialists who offer it) → date & time (fully booked days
   skipped, past times disabled) → details with validation → confirmation with a reference code and an
   **Add to calendar (.ics)** download.
10. **Sticky Call / Book bar on phones.**

Keyboard access, focus trapping in dialogs, reduced-motion support and screen-reader labels are built in.

## Editing content

| To change…                                         | Edit                              |
| -------------------------------------------------- | --------------------------------- |
| Treatments, prices, dentists, reviews, FAQs, hours | `src/data/site.js`                |
| Which dentist offers which treatment               | `src/data/site.js` → `dentistsByCategory` |
| Appointment slot rules (lunch, booked share)       | `src/lib/slots.js`                |
| Colours, fonts, radii                              | `src/styles/global.css` → `:root` |
| Page title and meta description                    | `index.html`                      |

The booking flow is a **front-end simulation**: nothing is sent or stored. Replace the `setTimeout` in
`src/components/BookingFlow.jsx` with a call to the clinic's booking system.

## Before using this for a real client

- Replace the photography (Unsplash placeholders under the [Unsplash License](https://unsplash.com/license)) and
  use real, consented before/after cases.
- Replace the placeholder phone numbers, WhatsApp number, email and address.
- Check medical-advertising rules that apply to the clinic before publishing claims or reviews.
- Fonts load from Google Fonts; self-host them if required.
