# Multi-World Portfolio

A story-driven personal portfolio site with three distinct "worlds": About (Professional), Writer (Storyteller), and Company (KrAIonyX venture). Built with React, TypeScript, and TailwindCSS.

## Features

- **Welcome Hall**: Landing page with typing animation and portal cards
- **About World**: Professional portfolio with projects, experience, certifications, and contact
- **Writer World**: Literary showcase with story gallery and individual story pages
- **Company World**: KrAIonyX company site with black/grey/white aesthetic

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:8080`

### Build

```bash
npm run build
```



## Accessibility

- All interactive elements have proper ARIA labels
- Keyboard navigation supported
- Semantic HTML structure
- Focus states visible

## Technologies

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **Shadcn/ui** - UI components
- **React Router v6** - Routing
- **Lottie** - Animations
- **Lucide React** - Icons

## Browser Support

Modern browsers with ES6+ support:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

MIT

## Deployment to GitHub

To deploy this project to GitHub, follow these steps:

1.  **Initialize Git** (if not already done):
    ```bash
    git init
    ```

2.  **Add all files to staging**:
    ```bash
    git add .
    ```

3.  **Commit changes**:
    ```bash
    git commit -m "Initial commit"
    ```

4.  **Rename branch to main**:
    ```bash
    git branch -M main
    ```

5.  **Add remote repository**:
    ```bash
    git remote add origin https://github.com/Anurag-Srivastav-Thammera/Portfoliozshare.git
    ```
    *Note: If the remote already exists, you can remove it first using `git remote remove origin`.*

6.  **Push to GitHub**:
    ```bash
    git push -u origin main
    ```
### sticky ness behavior logic

Summary for Implementation in Other Pages:
To replicate this elsewhere, just follow this structure:

Section A (Background): Give it sticky top-0 h-screen z-0.
Section B (Foreground): Give it relative z-10 bg-[YourColor].
This works perfectly without any complex JavaScript libraries! Do you want me to help implement this on any specific new page you're working on?
