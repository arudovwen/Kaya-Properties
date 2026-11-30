# Kaya Properties & Investment

Kaya Properties & Investment is an education-led real estate and land advisory website for eco-conscious property investment in Lagos, Nigeria. The site presents estate listings, consultation and onboarding flows, testimonials, book information, and direct WhatsApp/contact options.

## Tech stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Google Sheets CSV integration for live estate listings
- WhatsApp, Calendly, Selar, Paystack, Tally, and webhook integrations

## Requirements

- Node.js 18 or newer
- npm

## Local development

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local environment file:

   ```bash
   cp .env.example .env
   ```

   On Windows PowerShell, use:

   ```powershell
   Copy-Item .env.example .env
   ```

3. Configure the values described below.

4. Start the development server:

   ```bash
   npm run dev
   ```

The Vite server runs on `http://localhost:3000`.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server on port 3000 |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run the TypeScript compiler without emitting files |

## Environment variables

Copy `.env.example` to `.env` and add the integrations you need. All public browser variables use the `VITE_` prefix.

| Variable | Purpose |
| --- | --- |
| `VITE_WHATSAPP_NUMBER` | WhatsApp number used for general property inquiries |
| `VITE_WHATSAPP_DESK_NUMBER` | WhatsApp number used for advisory-desk inquiries |
| `VITE_CALENDLY_URL` | Calendly or Cal.com booking-page URL |
| `VITE_SELAR_BOOK_URL` | Selar book checkout or product URL |
| `VITE_PAYSTACK_BOOK_URL` | Paystack storefront or checkout URL |
| `VITE_TALLY_FORM_URL` | Tally or compatible form embed URL |
| `VITE_LEADS_WEBHOOK_URL` | Endpoint that receives submitted lead data |
| `VITE_ESTATES_SHEET_CSV_URL` | Published Google Sheets CSV URL or share URL |
| `GEMINI_API_KEY` | Optional secret for Gemini-powered AI features |

The estate listing integration is the only integration that can replace the application's built-in estate data. If the CSV URL is empty or unavailable, the app automatically falls back to the estate records in `src/data/kayaData.ts`.

## Managing live estates with Google Sheets

The repository includes a starter spreadsheet format at [`public/kaya-estates-template.csv`](public/kaya-estates-template.csv).

1. Open or duplicate the template in Google Sheets.
2. Update estate names, prices, status, title information, image URLs, gallery URLs, and availability.
3. Use the same sheet header names shown in the template:
   `slug`, `name`, `location`, `status`, `title_status`, `starting_price`, `executive_price`, `plot_sizes`, `plots_left`, `eco_highlight`, `handover`, `survey_plan_no`, `tagline`, `image_url`, and `visible`.
4. In Google Sheets, choose **File > Share > Publish to web**.
5. Select the estate worksheet and **Comma-separated values (.csv)** format.
6. Publish the sheet and copy the generated CSV URL.
7. Set `VITE_ESTATES_SHEET_CSV_URL` to that URL in `.env` or in the hosting provider's environment settings.

Regular Google Sheets share URLs are also accepted. The application converts a sheet URL into a CSV endpoint automatically.

### Estate CSV notes

- `slug` creates the estate detail-page route and should remain lowercase and unique.
- Set `visible` to `FALSE`, `NO`, `0`, or `hidden` to exclude an estate.
- Google Drive image share links are converted to direct embeddable image URLs.
- Additional supported columns include `home_image_url`, `gallery_1`, `gallery_2`, `gallery_3`, `corridor`, `coordinates`, `gps_label`, `filter_location`, `filter_sizes`, `map_image_url`, and custom plot labels.
- Existing built-in estate data is used as a fallback for optional fields that are not present in a CSV row.

## Lead capture

The app stores its latest 50 form submissions in browser local storage. When `VITE_LEADS_WEBHOOK_URL` is configured, submissions are also sent to that endpoint.

For Google Sheets:

1. Create an Apps Script web app that accepts JSON POST requests.
2. Append each submission to a worksheet.
3. Deploy the script with access granted to the intended users or as a public web app.
4. Set `VITE_LEADS_WEBHOOK_URL` to the deployment URL.

The deployed sheet and the Apps Script access policy should be reviewed before collecting real visitor data.

## Production build

```bash
npm run lint
npm run build
```
  
Deploy the contents of `dist/` to Vercel, Netlify, Cloudflare Pages, or another static host. Configure the public `VITE_*` values in the hosting dashboard for production deployments.

## Project structure

```text
src/
  components/       Shared React components
  config/           Integration environment configuration
  data/             Built-in estate and marketing data
  pages/            Route-level website pages
  services/         Google Sheets estate loading
public/
  assets/           Brand images and downloadable assets
  kaya-estates-template.csv
```
