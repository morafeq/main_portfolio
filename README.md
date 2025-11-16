# Portfolio Website - HTML/CSS/JS

A modern portfolio website built with vanilla HTML, CSS, and JavaScript. This is a conversion from a React-based portfolio to a pure HTML/CSS/JS implementation.

## Features

- **Hero Section** with animated canvas background
- **Projects Section** showcasing portfolio work
- **About Section** with skills and services
- **Project Detail Pages** for each portfolio project
- **Responsive Design** that works on all devices
- **Smooth Animations** using CSS and JavaScript
- **Interactive Canvas Background** with mouse-responsive particles

## File Structure

```
/
├── index.html          # Main homepage
├── project-1.html      # Project detail page 1
├── project-2.html      # Project detail page 2 (CTOUCH)
├── project-3.html      # Project detail page 3
├── project-4.html      # Project detail page 4
├── styles.css          # Custom CSS styles
├── script.js           # JavaScript functionality
├── src/
│   └── assets/        # Images and assets
│       ├── C_Touch/   # CTOUCH project images
│       ├── aboutme.jpeg
│       └── ...
└── README.md
```

## How to Use

1. **Open the website**: Simply open `index.html` in a web browser
2. **Local Development**: Use any local web server (e.g., Python's `http.server`, Node's `http-server`, or VS Code's Live Server)
3. **Deploy**: Upload all files to any web hosting service

### Using a Local Server (Recommended)

#### Python 3
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`

#### Node.js (http-server)
```bash
npx http-server
```

#### VS Code
Install the "Live Server" extension and click "Go Live"

## Dependencies

- **Tailwind CSS** (via CDN) - Utility-first CSS framework
- **Google Fonts** - Space Grotesk font family

No build process or Node.js required!

## Features Breakdown

### Hero Section
- Animated liquid canvas background
- Mobile-responsive navigation
- Smooth scroll indicators

### Projects Section
- Project cards with hover effects
- Links to detailed project pages
- Grid layout responsive to screen size

### About Section
- Profile image with hover effects
- Skills grid (UX/UI Design & Frontend Development)
- Services cards

### Project Detail Pages
- Full project information
- Design process (Double Diamond methodology)
- Project images and activities
- Impact/results section

## Customization

### Update Projects
Edit the `projects` array in `script.js`:
```javascript
const projects = [
  {
    id: 1,
    title: "YOUR PROJECT TITLE",
    subtitle: "Project Subtitle",
    // ... more properties
  }
];
```

### Update Skills
Edit `uxSkills` and `frontendSkills` arrays in `script.js`

### Update Contact Information
Edit the footer section in `index.html`

### Styling
- Modify `styles.css` for custom styles
- Tailwind utility classes are used throughout for rapid styling

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- The canvas background animation requires JavaScript
- Some features use modern CSS features (backdrop-filter, etc.)
- Images should be optimized for web use
- The website uses relative paths for assets

## License

This portfolio template is available for personal
