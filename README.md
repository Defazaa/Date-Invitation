# 💌 Our Little Date Invitation

[![Status: In Progress](https://img.shields.io/badge/Status-In%20Progress-purple.svg)]()
[![Tech: HTML/CSS/JS](https://img.shields.io/badge/Tech-HTML%20%7C%20CSS%20%7C%20JS-6b4c8a.svg)]()
[![Feature: Google Calendar](https://img.shields.io/badge/Feature-Google%20Calendar-4285F4.svg)]()

Welcome to the **Our Little Date Invitation** repository! This project is a lightweight, static, pastel-purple digital date invitation website designed with a personal hand-drawn aesthetic and a one-click **Add to Google Calendar** feature.

---

## 📌 1. About the Project

**Our Little Date Invitation** is a sweet and practical alternative to a traditional text invite. The recipient can read a personal letter, view the date details and outfit inspiration, and save the event directly to their Google Calendar without needing to log in or deal with complex setups.

### 🎯 Key Features

1. **Hand-Drawn Title Header:** Uses a custom `title.png` asset to preserve the exact handwritten typography, sparkles, and botanical doodles from the illustration.
2. **Side Floral Decorations:** Features left and right floral illustrations (`flower-left.png` & `flower-right.png`) that symmetrically frame the invitation card on desktop and adapt gracefully on mobile.
3. **Invitation Letter Card:** A soft-bordered card in plum purple displaying the greeting, message, date, time, and location in a clean *monospace* font.
4. **One-Click "Add to Google Calendar" Button:** Automatically opens Google Calendar pre-filled with the event title, UTC start/end time, location, and notes (plus an optional `.ics` download for Apple Calendar users).
5. **Outfit Theme Card:** Highlights the dress code (*Casual & Cozy*) along with an optional outfit inspiration illustration.

---

## 🏗️ 2. Page Architecture & File Structure

This website is built as a **pure static site** (no backend or database required), making it super easy to develop in VS Code and deploy to GitHub Pages, Netlify, or Vercel.

### Layout Overview

```text
              [ title.png ]
       "YOU ARE INVITED TO OUR DATE"

[ flower-left ]   [ Invitation Letter Card  ]   [ flower-right ]
                  [ Add to Google Calendar  ]

                  [    Outfit Theme Card    ]
                  [       outfit.png        ]
```

### VS Code Directory Structure

```text
date-invitation/
├── assets/                 # Transparent PNG visual assets
│   ├── title.png           # Hand-drawn "Our Little Date Invitation" title
│   ├── flower-left.png     # 3 flowers + cute couple doodle (left side)
│   ├── flower-right.png    # 3 flowers illustration (right side)
│   └── outfit.png          # Outfit inspiration illustration (optional)
│
├── css/
│   └── style.css           # Pastel purple theme, card layout & responsiveness
│
├── js/
│   └── script.js           # Google Calendar URL generator & .ics helper
│
├── index.html              # Main HTML structure
└── README.md               # Project documentation & PRD
```

---

## 🎨 3. Design System & Event Data Contract

### Color Palette & Typography

* **Primary Background:** Soft lavender-white (`#f9f6fb` or `#faf7fc`)
* **Borders & Accent Text:** Deep Plum (`#4a325c`)
* **Primary Button (CTA):** Solid Purple (`#6b4c8a`) with white text (`#ffffff`)
* **Subtitle & Label Font:** Clean *Sans-serif* (e.g., `Inter` / `Quicksand`)
* **Letter Body Font:** *Monospace* (e.g., `Courier Prime` / `Space Mono`)

### 📑 Google Calendar Configuration (`js/script.js`)

To keep event details easy to update, all date information is stored in a single configuration object inside `js/script.js`:

```javascript
const dateEvent = {
  title: "Our Little Date",
  // UTC format: YYYYMMDDTHHMMSSZ (e.g., WIB is UTC+7, so subtract 7 hours)
  // Example: Dec 26, 2026 | 16:00 - 19:00 WIB -> 09:00 - 12:00 UTC
  startUtc: "20261226T090000Z",
  endUtc: "20261226T120000Z",
  details: "Dress code: Casual & Cozy! Can't wait to see you.",
  location: "A surprise location!"
};
```

---

## ✅ 4. Development Checklist

### Phase 1: Assets & Structure (`index.html`)
- [ ] Create the pastel-purple visual mockup.
- [ ] Prepare `title.png`, `flower-left.png`, and `flower-right.png`.
- [ ] Organize `assets/`, `css/`, and `js/` folders in VS Code.
- [ ] Build the semantic HTML layout in `index.html`.

### Phase 2: Styling & Responsiveness (`css/style.css`)
- [ ] Apply the pastel-purple palette and Google Fonts.
- [ ] Arrange the side florals and central cards using Flexbox/Grid.
- [ ] Ensure mobile responsiveness (`@media (max-width: 768px)`).

### Phase 3: Interactivity & Google Calendar (`js/script.js`)
- [ ] Implement the `calendar.google.com/calendar/render` URL generator.
- [ ] Attach the generated URL to the **Add to Google Calendar** button.
- [ ] Test the link on both desktop and mobile devices.

### Phase 4: Deployment
- [ ] Push all project files to GitHub.
- [ ] Enable **GitHub Pages** or connect the repo to **Netlify / Vercel**.
- [ ] Send the invitation link!

---

## 📅 5. Simple Timeline

| Day | Focus Area | Deliverable |
| :---: | :--- | :--- |
| **Day 1** | Finalize PNG assets & set up folders in VS Code | Ready-to-code project structure |
| **Day 2** | Build `index.html` & `style.css` | Visual layout matching the mockup |
| **Day 3** | Build `script.js` (Google Calendar) & mobile testing | Working calendar button & accurate timezone |
| **Day 4** | Deploy online & share the invite link | Live website ready to open! |

---

## ❓ 6. FAQ & Troubleshooting

<details>
<summary><b>Q: Why is the Google Calendar time off by a few hours?</b></summary>
<br>
The <code>Z</code> at the end of the timestamp means UTC time. If your local timezone is <b>WIB (UTC+7)</b>, subtract 7 hours from your local time when setting <code>startUtc</code> and <code>endUtc</code>.
</details>

<details>
<summary><b>Q: Do I need a Google API key or OAuth login for the calendar button?</b></summary>
<br>
No! This project uses the standard Google Calendar web template URL, which works seamlessly in any browser with zero setup.
</details>

---

💡 *Enjoy the process, and have a wonderful date!* ✨
