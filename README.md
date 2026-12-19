# Nexora

**Nexora** is a modern, bilingual learning platform that brings diverse fields of knowledge—programming, design, data analytics, marketing, artificial intelligence, cybersecurity, and English—into one clear and welcoming learning experience.

The interface is fully localized in **Arabic (RTL)** and **English (LTR)**, supports **light and dark themes**, and is designed to feel consistent and accessible across desktop and mobile.

---

## ✨ Features

- **Bilingual experience** — Complete Arabic (RTL) and English (LTR) support, including mirrored layouts, direction-aware icons, localized course content, and Arabic/English instructor names.
- **Theme switching** — Light and dark modes powered by design tokens and persisted in `localStorage`.
- **Home page** — Hero section, featured courses, learning categories, an introduction to Nexora, and a closing call-to-action.
- **Course catalog** — Search by title, description, technology, category, or instructor; filter by category, level, and featured status; sort by featured, rating, or price.
- **Course details** — Detailed descriptions, learning outcomes, course metadata, and rich instructor profiles with role, bio, professional experience, and areas of expertise.
- **Coming-soon courses** — Upcoming courses display their instructors and full profiles with clear availability states.
- **Category cards** — Explore links that open the catalog pre-filtered by category.
- **About page** — Scroll-driven storytelling, animated learning path, mission and vision, values, and learning pillars with RTL-aware motion.
- **Responsive layout** — Collapsible mobile navigation, adaptive grids, and layout-safe typography on small screens.
- **Polished UI** — Glassmorphism surfaces, subtle ambient gradients, Lucide icons, skeleton loaders, and reduced-motion support.
- **Persistent preferences** — Language and theme choices are stored with Zustand's `persist` middleware.

---

## 🛠 Tech Stack

| Technology | Purpose |
| --- | --- |
| [React 19](https://react.dev/) | Component-based UI |
| [Vite 8](https://vite.dev/) | Development server and production build |
| [React Router 7](https://reactrouter.com/) | Client-side routing |
| [Tailwind CSS 4](https://tailwindcss.com/) | Utility-first styling and design tokens |
| [Zustand 5](https://zustand.docs.pmnd.rs/) | Lightweight state management with persistence |
| [Lucide React](https://lucide.dev/) | Consistent icon set |
| [react-loading-skeleton](https://github.com/dvtng/react-loading-skeleton) | Loading placeholders |
| [Oxlint](https://oxc.rs/) | Fast linting |

The project also uses the **React Compiler** through `@vitejs/plugin-react` and `@rolldown/plugin-babel`.

---

## 🚀 Getting Started

### Prerequisites

- Node.js **20.19+** or **22.12+**
- npm (or your preferred package manager)

### Installation

```bash
# Clone the repository
git clone https://github.com/KhatoonBadrea/Nexora.git
cd Nexora

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at the URL printed by Vite (typically `http://localhost:5173`).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint checks |

---

## 🗺 Routes

| Route | Page |
| --- | --- |
| `/` | Home — hero, featured courses, categories, about, CTA |
| `/courses` | Course catalog with search, filters, and sorting |
| `/courses/:courseId` | Course details and instructor profile |
| `/about` | About Nexora — story, mission, values, and approach |
| `*` | Not-found page |

---

## 🎨 Design System

Design tokens live in `src/index.css` and are exposed to Tailwind through `@theme inline`.

| Token | Light | Dark |
| --- | --- | --- |
| `--primary` | `#0043fe` | `#4c7dff` |
| `--navy` | `#102a56` | `#0b1425` |
| `--background` | `#f4f6fa` | `#0b1425` |
| `--surface` | `#ffffff` | `#172b49` |
| `--text-primary` | `#102a56` | `#f4f7fc` |
| `--text-secondary` | `#64748b` | `#b8c9e8` |
| `--border` | `#dce5f1` | `#2a405f` |
| `--aqua` | `#85ced1` | `#85ced1` |
| `--powder-blue` | `#a8d5f6` | `#a8d5f6` |

- **Arabic typography:** Tajawal
- **English typography:** Nunito Sans
- Fonts are loaded from Google Fonts in `index.html`.
- Components use logical CSS properties (`inset-inline`, `margin-inline`, `padding-inline`) where possible so layouts mirror naturally between RTL and LTR.

---

## 📁 Project Structure

```text
src/
├── assets/                  # Images, illustrations, and brand logos
├── components/
│   ├── common/              # Shared UI (Button, Container, Search)
│   ├── courses/             # CategoryCard, CourseCard, CourseArtwork
│   ├── sections/            # Page sections
│   │   ├── About/           # Home page about section
│   │   ├── AboutPage/       # About page visuals and scroll effects
│   │   ├── Categories/      # Categories section
│   │   ├── CTA/             # Closing call-to-action
│   │   ├── FeaturedCourses/ # Featured courses section
│   │   ├── Hero/            # Hero and welcome animation
│   │   └── NexoraWelcomeAnimation/
│   └── ui/                  # Navbar, Footer, Carousel, Skeleton
├── constants/               # Categories, courses, search data, featured courses
├── layouts/
│   └── MainLayout.jsx       # Shared navbar, main content, and footer
├── pages/                   # Route-level pages
├── stores/                  # Zustand stores (language, theme)
├── App.jsx                  # Route definitions
├── main.jsx                 # Application entry point
└── index.css                # Tailwind setup, design tokens, global styles
```

---

## 📚 Course Data

All course information is stored locally in `src/constants/courses.js`.

Each course includes:

- Localized `title`, `description`, `category`, and `level` (`ar` / `en`)
- Unique `slug` used in the course details route
- `categoryKey` for catalog filtering
- Localized `instructor` name
- A rich `instructorProfile` with localized `role`, `bio`, `experience`, and `expertise`
- `rating`, `reviews`, `students`, `price`, and `oldPrice`
- `isFeatured` and `status` (`available` or `coming-soon`)
- Detailed `longDescription`, `outcomes`, and additional metadata for the details page

The catalog currently includes **12 courses** across **7 categories**, with some marked as coming soon.

> **Note:** The project is front-end only. Authentication and payment flows are not implemented yet; the Login button links to `/login` as a placeholder.

---

## 🌐 Internationalization (i18n)

- Language state is managed in `src/stores/useLanguageStore.js`.
- Switching language updates `<html lang>` and `<html dir>` globally.
- Most copy is defined as localized objects inside components or constants (`ar` / `en`).
- Layouts and directional icons adapt to the active direction.
- The selected language is persisted in `localStorage` under `nexora-language`.

---

## 🌓 Theming

- Theme state is managed in `src/stores/useThemeStore.js`.
- The active theme is applied via `data-theme="dark"` on `<html>`.
- Tailwind's `dark:` variant is customized to follow that attribute.
- The selected theme is persisted in `localStorage` under `nexora-theme`.

---

## ♿ Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `footer`) and a dedicated `#main-content` target
- Descriptive `aria-label` attributes for icon-only controls
- Keyboard-accessible menus with `Escape` to close the mobile navigation
- Visible focus outlines on interactive elements
- `prefers-reduced-motion` support for animations and smooth scrolling

---

## 📄 License

This project is developed for educational and portfolio purposes.
