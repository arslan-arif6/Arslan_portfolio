# Arslan Arif | Portfolio

A fast, responsive personal portfolio built with plain HTML, CSS and JavaScript. No frameworks, no build step, just three files you can open and read.

**Live site:** https://arslan-arif6.github.io/Arslan_portfolio/

![Portfolio preview](assets/preview.png)

## About

I'm Arslan, a Software Engineering student at The Islamia University of Bahawalpur (BS, expected graduation early 2028). I build full stack web apps and I'm currently strengthening my fundamentals with Java and Data Structures and Algorithms. This portfolio is where I show what I've built, what I've learned and how to reach me.

## Features

- **Single-page layout** with smooth scrolling: About, Projects, Skills, Experience, Education and Contact
- **Light and dark themes** with a circular reveal transition, and the choice is remembered
- **Fully responsive**, with a hamburger menu and touch-friendly layout on phones
- **Subtle animations**: staggered page-load sequence, typing effect, scroll reveal, cursor-follow glow on cards and a floating network background
- **Accessible by default**: semantic HTML, keyboard focus styles and `prefers-reduced-motion` support
- **Easy to edit**: all contact links live in one `CONFIG` block in `script.js`

## Built with

- HTML5
- CSS3 (custom properties, grid, flexbox, `@property`, View Transitions)
- Vanilla JavaScript (canvas, IntersectionObserver)
- Google Fonts: Bricolage Grotesque and Figtree

## Project structure

```
Arslan_portfolio/
├── index.html      # page structure and content
├── style.css       # themes, layout, animations, responsive rules
├── script.js       # links config, theme toggle, animations, mobile menu
└── assets/
    └── photo.jpg   # profile photo
```

## Run it locally

1. Clone the repository:
   ```bash
   git clone https://github.com/arslan-arif6/Arslan_portfolio.git
   ```
2. Open the folder in VS Code.
3. Right-click `index.html` and choose **Open with Live Server** (or simply open `index.html` in your browser).

## Customize

- **Links:** edit the `CONFIG` block at the top of `script.js` (email, LinkedIn, GitHub, Fiverr).
- **Colors:** change the variables at the top of `style.css` (`--acc`, `--bg`, `--ink` and others). Dark theme colors are in the `[data-theme="dark"]` block.
- **Photo:** replace `assets/photo.jpg` with your own image.

## Featured work

- **Home Made Food (KitchenHub):** a live online ordering platform with an admin panel, built with Next.js and Supabase. [Source code](https://github.com/arslan-arif6/Food_0dering-platform)
- **Password Protection System:** a database-backed system for keeping user credentials safe.
- **Thoughtly:** a "second brain" mobile app built with Expo and React Native.

## Contact

- LinkedIn: [Arslan Arif](https://www.linkedin.com/in/arslan-arif-45a62a308/)
- GitHub: [@arslan-arif6](https://github.com/arslan-arif6)

---

Designed and built by Arslan Arif in Bahawalpur, Pakistan.
