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

## Project Structure

```
src/
├── components/
│   ├── loaders/         # Loading state components
│   ├── ui/              # Shadcn UI components
│   ├── ChatWidget.tsx   # AI Chat widget
│   ├── ChatWidgetUI.tsx # Chat widget UI implementation
│   ├── Footer.tsx       # Shared footer component
│   ├── IconCloud.tsx    # Interactive icon cloud
│   ├── NavLink.tsx      # Navigation link component
│   └── TypingText.tsx   # Custom typing animation component
├── data/
│   ├── chat-contexts/   # Context data for AI chat personas
│   ├── company.ts       # Company data
│   ├── portfolioContext.json # Portfolio context for AI
│   ├── projects.ts      # Project data
│   └── stories.ts       # Story data
├── hooks/
│   ├── use-mobile.tsx   # Mobile detection hook
│   ├── use-toast.ts     # Toast notification hook
│   └── useCountTo.ts    # Counter animation hook
├── pages/
│   ├── About/           # About World (Professional)
│   │   ├── AboutMe.tsx
│   │   ├── AboutPage.tsx
│   │   ├── Certifications.tsx
│   │   ├── Contact.tsx
│   │   ├── Counters.tsx
│   │   ├── Experience.tsx
│   │   ├── Footer.tsx
│   │   ├── FunStats.tsx
│   │   ├── Hero.tsx
│   │   ├── Name.tsx
│   │   ├── PreFooter.tsx
│   │   ├── ProjImages.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── Projects.tsx
│   │   ├── SanskritSloka.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Sidebar.tsx
│   │   └── TechSkills.tsx
│   ├── Company/         # Company World (KrAIonyX)
│   │   ├── About.tsx
│   │   ├── Build.tsx
│   │   ├── CompanyPage.tsx
│   │   ├── Contact.tsx
│   │   ├── Features.tsx
│   │   ├── FinalMessage.tsx
│   │   ├── Footer.tsx
│   │   ├── FounderQuotes.tsx
│   │   ├── FounderStory.tsx
│   │   ├── Hero.tsx
│   │   ├── Labs.tsx
│   │   ├── Name.tsx
│   │   ├── Philosophy.tsx
│   │   ├── Roadmap.tsx
│   │   ├── Sidebar.tsx
│   │   ├── SignatureProjects.tsx
│   │   ├── Team.tsx
│   │   └── Vision.tsx
│   ├── Writer/          # Writer World (Storyteller)
│   │   ├── About.tsx
│   │   ├── Footer.tsx
│   │   ├── FutureProj.tsx
│   │   ├── Gallery.tsx
│   │   ├── Hero.tsx
│   │   ├── Journey.tsx
│   │   ├── OtherLayers.tsx
│   │   ├── Quotes.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Stat.tsx
│   │   ├── StoryCard.tsx
│   │   ├── StoryPage.tsx
│   │   ├── Subscription.tsx
│   │   ├── Why.tsx
│   │   ├── WriterPage.tsx
│   │   ├── WriterReveal.tsx
│   │   └── Youtube.tsx
│   ├── FunStatistics.tsx # Global statistics page
│   ├── Index.tsx        # Main entry point
│   ├── NotFound.tsx     # 404 page
│   └── WelcomeHall.tsx  # Landing page
└── assets/
    ├── fonts/
    ├── about-hero.jpg
    ├── company-hero.jpg
    ├── profile.jpg
    └── welcome-bg.jpg
```

## Customization

### Lottie Animations

To add Lottie animations:

1. Download your Lottie JSON files
2. Place them in `/public/lotties/`
3. Update the references in components:
   - `Counters.tsx` (About page)

Example Lottie files needed:
- `projects.json`
- `certificates.json`
- `internships.json`
- `realworld.json`

### Paper Texture

The Writer world uses a paper texture background. The texture is already generated at `/public/textures/paper.png`. To use your own:

1. Replace `/public/textures/paper.png` with your texture
2. Ensure it's tileable for seamless repetition

### Hero Images

Hero images are located in `src/assets/`. To replace them:

1. Add your images to `src/assets/`
2. Update the imports in respective Hero components:
   - `pages/About/Hero.tsx`
   - `pages/Company/Hero.tsx`
   - `pages/WelcomeHall.tsx`

### Content

Edit the data files to customize content:

- **Projects**: `src/data/projects.ts`
- **Stories**: `src/data/stories.ts`
- **Company info**: `src/data/company.ts`

## Design System

The app uses a comprehensive design system defined in:
- `src/index.css` - CSS variables and base styles
- `tailwind.config.ts` - Tailwind configuration

### Color Schemes

- **Landing/About**: Neutral blues and greys
- **Writer**: Warm sepia tones defined with `--writer-*` variables
- **Company**: Strict black/white/grey palette with `--company-*` variables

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
    git remote add origin https://github.com/Anurag-Srivastav-Thammera/3-layers.git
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