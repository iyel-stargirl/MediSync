# MediSync

MediSync is a browser-based student health information manager for maintaining student profiles and consultation records.

## Features

- Create, edit, search, filter, and review student health profiles.
- Record consultations and view recent activity from the dashboard.
- Review health summaries and export student or consultation reports as CSV.
- Import one or more student-profile CSV files. New Student IDs are added; duplicates and invalid rows are skipped.
- Download and restore JSON backups.
- Review a local activity log of record, consultation, import, backup, and settings changes; browse 10 entries per page, export it as CSV, and delete individual entries or clear the log.
- Choose a theme and adjust compact layout, text size, and motion preferences.
- Capitalize names by word and the first character of other free-text fields when editing or importing. Student IDs, email addresses, phone numbers, dates, and numeric values are left unchanged.

## Run locally

There is no build step or package installation. Serve the repository as a static site, for example with VS Code Live Server or:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`. MediSync loads several interface libraries from jsDelivr, so an internet connection is needed for those libraries.

## Data and privacy

Student profiles, consultations, preferences, and the latest 500 activity-log entries are stored in this browser's local storage. The activity log is shared by anyone using this browser; without user accounts, it records what changed and when, not who made each change. It can be downloaded as a CSV, and individual entries or the full log can be deleted. It does not sync to other devices or appear in backups and is not a tamper-proof compliance audit trail. The static Vercel deployment does not provide a backend or synchronize data between users or browsers. Clearing this site's browser data can remove records; download and securely store backups regularly.

The app does not provide user authentication or server-side protection. Use only data approved for this environment and follow your institution's requirements for handling student health information.

## Deployment

Deploy the repository as a static site with `index.html` as its entry point. No server-side runtime is required.
