# LostLink — Campus Lost & Found

A simple, responsive campus lost-and-found board that helps students report missing belongings, post found items, search reports and mark items as returned.

## Features

- Create lost and found reports
- Item name, category, location, date, description and contact method
- Search by item, location or details
- Filter by report type and category
- Community dashboard counts for lost, found and returned reports
- Mark a report as returned
- Responsive mobile-first interface
- Browser LocalStorage persistence
- Installable PWA with basic offline shell caching
- Demo reports included on first launch

## Run locally

No build tools or packages required.

```bash
git clone https://github.com/YOUR-USERNAME/lostlink-campus.git
cd lostlink-campus
python -m http.server 8000
```

Open `http://localhost:8000`. You can also open `index.html` directly, but service-worker/offline support requires a local server or HTTPS.

## Deploy using GitHub Pages

1. Create a public repository named `lostlink-campus`.
2. Upload all files to the repository root.
3. Open **Settings → Pages**.
4. Select **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then save.
6. Wait for the Pages URL to appear.

## Important MVP limitations

- Reports are stored only in the current browser using LocalStorage. They are not shared between students or devices.
- No backend, account system, moderation queue or real-time notifications are included.
- Contact details entered by users are visible to anyone who can access that browser's stored report data. Use a safe campus contact method and do not publish private phone numbers or sensitive information.
- Demo reports are illustrative examples, not real campus reports.
- For a real campus deployment, add Firebase/Supabase, authenticated accounts, report moderation, spam controls, image upload validation and privacy controls.
- Encourage users to verify ownership before returning valuable items. Campus staff should handle sensitive items such as IDs, wallets and electronics where possible.

## Suggested repository metadata

- **Repository:** `lostlink-campus`
- **Description:** A campus lost and found platform to report, discover and reunite lost belongings.
- **Topics:** `lost-and-found` `campus` `student-project` `javascript` `html` `css` `pwa`

## Roadmap

- [ ] Firebase or Supabase shared database
- [ ] Optional photo uploads with file type and size validation
- [ ] User authentication and verified campus email
- [ ] Admin moderation and report review
- [ ] Private contact relay instead of displaying contact details
- [ ] Duplicate and possible-match suggestions
- [ ] Report expiry and archive workflow

## License

MIT. See [LICENSE](LICENSE).
