# Nandhini S — Personal Portfolio

A premium, modern, and responsive personal portfolio website built with HTML, CSS, and JavaScript. Designed for recruiters, ATS compatibility, and professional presentation.

![Portfolio Preview](assets/images/profile-placeholder.svg)

## Project Overview

This portfolio showcases Nandhini S's skills, experience, projects, education, and certifications as a Python Developer and Full Stack Developer. It features a clean glassmorphism design with smooth animations, dark/light mode, and full mobile responsiveness.

## Features

- **Hero Section** — Typing animation, particle background, profile image, CTA buttons
- **About Me** — Bio with animated statistics counters
- **Skills** — Animated progress bars and soft skill tags
- **Experience** — Responsive vertical timeline
- **Projects** — Glassmorphism cards with hover effects
- **Education** — Timeline design with academic history
- **Certifications** — Interactive credential cards
- **Contact** — EmailJS-powered contact form (no backend required)
- **Dark / Light Mode** — Persistent theme toggle
- **Sticky Navigation** — Active section highlighting on scroll
- **Scroll Progress Bar** — Visual page scroll indicator
- **Back to Top** — Smooth scroll button
- **Loading Screen** — Branded page loader
- **AOS Animations** — Smooth reveal on scroll
- **SEO Optimized** — Meta tags, Open Graph, structured data (JSON-LD)
- **Performance** — Lazy loading, minimal dependencies

## Tech Stack

| Category | Technologies |
|----------|-------------|
| Markup | HTML5 |
| Styling | CSS3, Bootstrap 5 |
| Scripting | Vanilla JavaScript (ES6+) |
| Animations | AOS (Animate On Scroll) |
| Background | Particles.js |
| Icons | Bootstrap Icons |
| Fonts | Google Fonts (Poppins, Inter) |
| Contact | EmailJS |
| Deployment | GitHub Pages, Netlify, Vercel |

## Folder Structure

```
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   └── profile-placeholder.svg
│   ├── resume/
│   │   └── resume.pdf          ← Add your resume here
│   └── icons/
│       └── favicon.svg
└── README.md
```

## Installation

1. **Clone or download** the repository:
   ```bash
   git clone https://github.com/Nithu170/portfolio.git
   cd portfolio
   ```

2. **Replace placeholder assets:**
   - Add your photo to `assets/images/` and update the path in `index.html`
   - Add your resume as `assets/resume/resume.pdf`

3. **Configure EmailJS** (for contact form):
   - Create a free account at [emailjs.com](https://www.emailjs.com/)
   - Create an email service and template
   - Update credentials in `js/script.js`:
     ```javascript
     emailjs: {
       publicKey: 'YOUR_PUBLIC_KEY',
       serviceId: 'YOUR_SERVICE_ID',
       templateId: 'YOUR_TEMPLATE_ID'
     }
     ```

4. **Preview locally:**
   - Open `index.html` directly in a browser, or
   - Use a local server (recommended):
     ```bash
     # Python
     python -m http.server 8080

     # Node.js (npx)
     npx serve .
     ```
   - Visit `http://localhost:8080`

## Deployment

### GitHub Pages

1. Push the project to a GitHub repository
2. Go to **Settings → Pages**
3. Under **Source**, select `main` branch and `/ (root)` folder
4. Save — your site will be live at `https://username.github.io/repo-name/`

### Netlify

1. Sign in at [netlify.com](https://www.netlify.com/)
2. Click **Add new site → Import an existing project**
3. Connect your GitHub repo or drag-and-drop the folder
4. Build settings: leave blank (static site, no build command)
5. Deploy — Netlify provides a free `.netlify.app` URL

### Vercel

1. Sign in at [vercel.com](https://vercel.com/)
2. Click **Add New → Project**
3. Import your GitHub repository
4. Framework preset: **Other** (no build step needed)
5. Deploy — Vercel provides a free `.vercel.app` URL

## Customization

| What to change | Where |
|----------------|-------|
| Personal info & content | `index.html` |
| Colors & styling | `css/style.css` (`:root` variables) |
| Typing titles, EmailJS, particles | `js/script.js` (`CONFIG` object) |
| Profile photo | `assets/images/` |
| Resume | `assets/resume/resume.pdf` |
| SEO & social links | `<head>` section in `index.html` |

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## License

This project is open source and available for personal use.

---

**Nandhini S** — Python & Full Stack Developer  
[LinkedIn](https://www.linkedin.com/in/nandhini-s) · [GitHub](https://github.com/Nithu170) · [Email](mailto:nr5811508@gmail.com)
