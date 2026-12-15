# Jerry S George — QA Engineer & Software Test Engineer Portfolio

Portfolio repository for **Jerry S George**, showcasing experience in Manual & Automation Testing, Playwright, Selenium, API Testing, Java, Python, JavaScript, and React.

## Project Structure

```text
.
├── Jerry_Portfolio.html          # Standalone single-file HTML/CSS/JS portfolio
├── Jerry_S_George_Resume.pdf     # Resume PDF
├── portfolio/                    # Multi-file static HTML/CSS/JS portfolio
│   ├── index.html
│   ├── css/style.css
│   ├── js/script.js
│   └── assets/Jerry_S_George_Resume.pdf
└── react-portfolio/              # React + Vite portfolio application
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── public/assets/Jerry_S_George_Resume.pdf
    └── src/
        ├── App.jsx
        ├── App.css
        ├── main.jsx
        └── components/           # Navbar, Hero, About, Skills, Experience, Projects, Certifications, Contact, Footer
```

## How to Run

### 1. React + Vite Portfolio (`react-portfolio/`)

Requires **Node.js** and **npm**.

```bash
cd react-portfolio
npm install
npm run dev
```

To create a production build and preview it locally:

```bash
npm run build
npm run preview
```

### 2. Static Portfolio (`portfolio/` or `Jerry_Portfolio.html`)

- **Quick view:** Open `Jerry_Portfolio.html` or `portfolio/index.html` directly in your browser.
- **Local HTTP server (optional):**

```bash
# Using Python
python -m http.server 8000
```

Then open `http://localhost:8000/Jerry_Portfolio.html` or `http://localhost:8000/portfolio/` in your browser.

