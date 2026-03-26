# 📚 FRCRCE Library — Book Issue & Digital Catalog System

> **Fr. Conceicao Rodrigues College Of Engineering**  
> **Department of Electronics & Computer Science**  
> A premium, dark-luxury academic library management web app — pure HTML/CSS/JS.

---

## 🖥️ Live Demo

After deploying to GitHub Pages, your URL will be:
```
https://<your-username>.github.io/<repo-name>/
```

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 Login | Roll number authentication (password = roll number by default) |
| 🔍 Live Search | Real-time search across titles, authors, genres, ISBNs |
| 📂 Categories | Filter by CS / Electronics / Mathematics / General / Reference |
| 📖 Book Details | Full modal with cover, metadata, description, availability |
| 🛒 Cart System | Add books → Issue individually or all at once |
| 📋 Issue Tracker | Issued books with due dates (14-day period) |
| 📄 Receipts | Printable HTML receipt for issued books |
| 📖 E-Book Reader | Embedded iframe viewer for external PDF links |
| ❤️ Wishlist | Save books to personal wishlist |
| 👤 Profile | Edit name, semester, change password |
| 📜 History | Full borrowing history log |
| 🌓 Dark/Light Mode | Toggle with localStorage persistence |
| 📱 Mobile Responsive | Hamburger menu + fully responsive layout |
| 💾 Offline Storage | All data persisted in localStorage |
| 🔔 Notifications | Overdue / due-soon alerts |

---

## 📁 Folder Structure

```
ECS-Library/
│
├── index.html       ← Full app shell with all HTML sections (login, dashboard,
│                       cart, profile, modals)
│
├── style.css        ← Complete styling:
│                       - CSS variables (dark/light modes)
│                       - Glassmorphism cards
│                       - Keyframe animations
│                       - Responsive breakpoints
│                       - Hover effects & transitions
│
├── app.js           ← All application logic:
│                       - 24 mock books (5 categories)
│                       - Login & auth with localStorage
│                       - Page navigation system
│                       - Book search, filter, sort
│                       - Cart & issue management
│                       - Receipt generation & print
│                       - Profile management
│                       - Toast notifications
│                       - Particle canvas animation
│
└── README.md        ← This file
```

---

## 🎨 Design System

| Element | Value |
|---|---|
| Primary Red | `#C0032C` |
| Jet Black | `#0A0A0A` |
| Background | `#0D0D0D → #1A1A1A` |
| Accent Gold | `#D4A853` |
| Accent Rose | `#FF6B6B` |
| Heading Font | `Playfair Display` (Google Fonts) |
| Body Font | `DM Sans` (Google Fonts) |
| Cards | Glassmorphism (`backdrop-filter: blur`) |
| Hover Effects | Red glow shadow + lift transform |

---

## 🔑 Login Credentials

The system uses **Roll Number = Password** authentication:

```
Roll Number: CS2021001
Password:    CS2021001
```

Any roll number works — just type the same value in both fields.  
Custom passwords can be set from the Profile page.

---

## 📚 Mock Book Catalog

**24 books across 5 categories:**

| Category | Books |
|---|---|
| 💻 Computer Science | Introduction to Algorithms, OS Concepts, DBMS, Computer Networks, Design & Analysis of Algorithms, Compiler Design |
| ⚡ Electronics | Signals & Systems, VLSI Design, Microprocessors, Analog Electronics, Digital Circuits, Electromagnetic Field Theory |
| ➕ Mathematics | Discrete Mathematics, Linear Algebra, Probability & Statistics, Advanced Engineering Mathematics, Numerical Methods |
| 📝 General | Technical Communication, Project Management, Ethics in Technology, Soft Skills for Engineers |
| 📌 Reference | The Pragmatic Programmer, Clean Code, IEEE Reference Guide |

---

## 🚀 GitHub Pages Deployment — Step by Step

### Method 1: Upload Directly (Easiest)

1. **Create a GitHub account** (if you don't have one): https://github.com/signup

2. **Create a new repository:**
   - Go to https://github.com/new
   - Repository name: `ecs-library` (or any name)
   - Set to **Public**
   - Click **Create repository**

3. **Upload files:**
   - Click **"uploading an existing file"** link
   - Drag and drop all 4 files:
     - `index.html`
     - `style.css`
     - `app.js`
     - `README.md`
   - Commit message: `"Add FRCRCE Library app"`
   - Click **Commit changes**

4. **Enable GitHub Pages:**
   - Go to **Settings** tab of your repo
   - Scroll down to **"Pages"** section (in left sidebar)
   - Under **"Source"**, select **Deploy from a branch**
   - Branch: `main` — Folder: `/ (root)`
   - Click **Save**

5. **Wait ~2 minutes**, then visit:
   ```
   https://<your-username>.github.io/ecs-library/
   ```

---

### Method 2: Git Command Line

```bash
# 1. Initialize git and add files
git init
git add .
git commit -m "Initial commit: FRCRCE Library app"

# 2. Create repo on GitHub (via web or gh CLI)
gh repo create ecs-library --public --source=. --remote=origin

# 3. Push to GitHub
git push -u origin main

# 4. Enable Pages via GitHub API or web UI (Settings → Pages → main branch)
```

---

### Method 3: GitHub Desktop (GUI)

1. Download **GitHub Desktop**: https://desktop.github.com/
2. Sign in with your GitHub account
3. File → **New Repository** (set local path to project folder)
4. Publish repository (make it Public)
5. Enable Pages from GitHub web interface (same as Method 1, Step 4)

---

## 🛠️ Local Development

No build tools required. Just open the file:

```bash
# Option 1: Simply open in browser
open index.html     # macOS
start index.html    # Windows

# Option 2: Use a simple local server (recommended)
npx serve .         # Node.js required
# or
python3 -m http.server 8080
# Then visit http://localhost:8080
```

> ⚠️ Opening `index.html` directly in browser works for most features.  
> A local server is only needed if you face CORS issues with fonts/icons.

---

## 📱 Browser Compatibility

| Browser | Support |
|---|---|
| Chrome 88+ | ✅ Full support |
| Firefox 85+ | ✅ Full support |
| Safari 14+ | ✅ Full support |
| Edge 88+ | ✅ Full support |
| Mobile Chrome | ✅ Full support |
| Mobile Safari | ✅ Full support |

---

## 🔒 Privacy & Data

- All data stored **locally** in browser's `localStorage`
- **No backend, no server, no database** — 100% client-side
- Data persists until browser cache is cleared
- Each user's data is namespaced by roll number

---

## 📝 Customization Guide

### Adding New Books
Edit the `BOOKS` array in `app.js`:
```javascript
{
  id: 'b025',
  title: 'Your Book Title',
  author: 'Author Name',
  publisher: 'Publisher Name',
  year: 2024,
  edition: '1st Edition',
  isbn: '978-X-XXX-XXXXX-X',
  genre: 'Computer Science',
  category: 'cs',           // cs | electronics | mathematics | general | reference
  totalCopies: 5,
  availableCopies: 3,
  color: 'linear-gradient(135deg, #C0032C, #8B0020)',  // any CSS gradient
  icon: 'fa-code',          // Font Awesome icon class
  description: 'Book description here...',
  featured: false,          // show in featured row?
  ebook: 'https://example.com/book.pdf'  // PDF/link URL
}
```

### Changing Department Name
Search and replace `"Department of Electronics & Computer Science"` in `index.html`.

### Changing Color Theme
Edit CSS variables in `style.css`:
```css
:root {
  --red:  #C0032C;   /* Primary brand color */
  --gold: #D4A853;   /* Accent/issue button color */
}
```

---

## 👨‍💻 Tech Stack

- **HTML5** — Semantic markup, no framework
- **CSS3** — Variables, Grid, Flexbox, Animations, Glassmorphism
- **Vanilla JavaScript** — Zero dependencies, localStorage API
- **Google Fonts** — Playfair Display + DM Sans
- **Font Awesome 6** — All icons
- **Canvas API** — Particle animation on login screen

---

## 📋 Academic Info

- **Project Type:** College Final Year Web Development Project
- **Department:** Electronics & Computer Science
- **Academic Year:** 2024–25
- **Grade Level:** Final Year / 7th-8th Semester
- **Course:** Web Technologies / Software Engineering / Internet Programming

---

*Built with ❤️ for ECS Department — No frameworks, no dependencies, just pure web.*
