# Daily Habit Tracker

A single-page habit tracker that runs in your browser, installs on your phone like an app, and can back up to Google Drive. No framework, no build step.

**Live demo:** [alaminchowdhury1122.github.io/Daily_Habit_Tracker](https://alaminchowdhury1122.github.io/Daily_Habit_Tracker/)

## Features

- Monthly grid with a tick box for every habit and every day
- Habits that repeat every 2 to 7 days, not only daily
- Daily spending counter with a monthly total
- Live summary: target, completed, remaining, best streak and a moon that fills as you finish
- Charts for daily completion percentage, habits done per day and top habits of the month
- Rocket journey bar that moves forward with every perfect day
- Export and import backups as a JSON file
- Optional cloud sync to Google Drive
- Installable as a Progressive Web App that works offline
- Quick Add mini app for your phone: log your daily spending on the go and it syncs to the main tracker

## Files

| File | Purpose |
| --- | --- |
| index.html | The main tracker: layout, styles and logic |
| Code.gs | Google Apps Script that receives and returns the Drive backup |
| sw.js | Service worker for offline use |
| manifest.webmanifest | App name, colours and icons for installing |
| logo.svg and icon files | Favicon and home screen icons |

**Quick Add mini app.** quick.html and quick.webmanifest make a small second app you can install on your phone. Log your daily spending there and it syncs to the main tracker through Drive.

## Run it

1. Download or clone the repository.
2. Open index.html in a browser, or host the folder on GitHub Pages.
3. On a phone, use the browser menu and choose Add to Home Screen.

Your data is saved in the browser's local storage on that device.

## Set up Drive sync

1. Create a new Google Apps Script project and paste in the contents of Code.gs.
2. Set your own secret token inside the script.
3. Deploy it as a Web App and copy the URL that ends in /exec.
4. In the tracker, tap Cloud sync, then paste the URL and your token.
5. On a new device, use Restore from Drive before you tick anything.

Keep your token private. Anyone with the URL and token can read your backup.

## Create your own monk mode dates

In index.html, find the line that starts with const monkStart and edit the start date and the number of days. Months in JavaScript start at 0, so January is 0.

## Tech

Plain HTML, CSS and JavaScript. Google Apps Script for sync. No dependencies.

## Author

*Built with discipline by* **𝑀𝓇. 𝒞𝒽𝑜𝓌𝒹𝒽𝓊𝓇𝓎**
