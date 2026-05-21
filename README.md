# PulseNews 📰

A modern, responsive news web application built with **HTML, CSS & JavaScript** using the [NewsAPI](https://newsapi.org) free API.

## Features

- 🔴 Live news ticker
- 🖼️ Hero card for top story
- 🗂️ Category filtering (General, Tech, Business, Sports, Health, Science, Entertainment)
- 🔍 Full-text search
- 🪟 Article modal popup
- 📱 Responsive design (mobile-friendly)
- ⚡ Smooth animations and transitions

## Project Structure

```
news-app/
├── index.html          ← Main HTML page
├── css/
│   └── style.css       ← All styles
├── js/
│   ├── config.js       ← API key + settings  ← EDIT THIS
│   ├── api.js          ← NewsAPI fetch logic
│   ├── ui.js           ← DOM rendering helpers
│   └── app.js          ← Main app logic
└── README.md
```

## Setup (3 Steps)

### Step 1 – Get a FREE API Key
1. Go to [https://newsapi.org/register](https://newsapi.org/register)
2. Sign up (free) and copy your API key

### Step 2 – Paste the Key
Open `js/config.js` and replace `YOUR_API_KEY_HERE`:

```js
const CONFIG = {
  API_KEY: 'paste_your_key_here',   // <-- HERE
  ...
};
```

### Step 3 – Open in Browser
Open `index.html` directly in Chrome, Firefox, or Edge.

> **Note:** NewsAPI free tier only allows `localhost` or `127.0.0.1` for development. Use VS Code Live Server or any local server.

---

## How to Upload to GitHub

### Prerequisites
- [Git installed](https://git-scm.com/downloads)
- [GitHub account](https://github.com)

### Step-by-Step

```bash
# 1. Open terminal inside the news-app folder

# 2. Initialize git
git init

# 3. Stage all files
git add .

# 4. First commit
git commit -m "Initial commit: PulseNews app"

# 5. Create a new repo on GitHub:
#    → Go to https://github.com/new
#    → Name it: news-app  (or anything you like)
#    → Set to Public or Private
#    → Click "Create repository"
#    → Copy the repo URL shown on the page

# 6. Link local folder to GitHub repo
git remote add origin https://github.com/YOUR_USERNAME/news-app.git

# 7. Push to GitHub
git branch -M main
git push -u origin main
```

Your code is now live on GitHub! 🎉

### Enable GitHub Pages (Optional – Free Hosting)
1. Go to your repo on GitHub
2. Click **Settings** → **Pages**
3. Under "Source", select **Branch: main** → folder: **/ (root)**
4. Click **Save**
5. Your site will be live at: `https://YOUR_USERNAME.github.io/news-app`

> ⚠️ **Security reminder:** Never commit your real API key to a public repo. For public deployment, use a backend proxy to hide the key.

---

## Tech Stack
- HTML5, CSS3 (custom properties, grid, flexbox, animations)
- Vanilla JavaScript (ES6+, async/await, Fetch API)
- [NewsAPI.org](https://newsapi.org) — free news API
- Google Fonts (Playfair Display + DM Sans)
