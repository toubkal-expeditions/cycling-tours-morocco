# Cycling Tours Morocco

Open this folder in VS Code. Use Node 22.13+ or 24 and run the following from the folder containing package.json.

```sh
npm install
npm run photos
npm run dev
```

The photo step is optional. It uses Python 3 and copies matching pictures from the original cycling-tours-morocco/images or previous cycling-morocco-arch/dist/tour-photos folders in your home directory. The originals stay untouched. You can skip it to use the bundled images. Visit http://localhost:3000 and leave Terminal running until you press Control+C.

- Edit src/app/page.tsx for the homepage.
- Find each page by its URL inside src/app. All 26 individual tours have a page.tsx under cycling-trips/trip.
- Edit src/data/tours.ts for names, distances, related tours and daily itineraries. Keep slugs in sync with folder names and navigation. Review per-page text and metadata when changing facts.
- Shared components live under src/components. Styles live in src/app/globals.css and src/app/tour.css.
- Enquiries download locally. WhatsApp opens the contact selector. No booking backend or payment system is configured.
- npm run build checks the production build. Run npm start after a successful build.
