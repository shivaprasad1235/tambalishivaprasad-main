# Tambali Shiva Prasad Portfolio

A responsive software-engineer portfolio built with React, TanStack Start, Tailwind CSS, and Motion.

The site presents my skills, projects, experience, achievements, certifications, and contact details in a clean white, black, and red design.

## Features

- Responsive portfolio layout
- Animated hero and typewriter roles
- Technology labels floating around the profile picture
- Scroll-triggered section and card animations
- Project filtering
- Skills, experience, achievements, and certifications sections
- Contact form with email integration
- Smooth navigation and scroll progress indicator
- Accessible reduced-motion support

## Tech Stack

- React 19
- TypeScript
- TanStack Start and TanStack Router
- Tailwind CSS 4
- Motion
- Radix UI
- Lucide React
- Vite

## Getting Started

### Requirements

- Node.js 20 or newer
- npm or Bun

### Installation

```bash
npm install
```

Or:

```bash
bun install
```

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

### Lint and Format

```bash
npm run lint
npm run format
```

## Project Structure

```text
src/
|-- assets/                  Images and static assets
|-- components/
|   |-- portfolio/           Portfolio sections and animations
|   `-- ui/                  Reusable UI components
|-- routes/                  TanStack file-based routes
|-- styles.css               Global theme and Tailwind styles
|-- router.tsx               Router configuration
`-- server.ts                Server entry
```

## Main Portfolio Sections

- Home
- About
- Skills
- Projects
- AI Workflow
- Experience
- Achievements
- Certifications
- Why Hire Me
- Contact

## Customization

- Update portfolio content in `src/components/portfolio/`.
- Change global colors and effects in `src/styles.css`.
- Replace the profile image at `src/assets/profile.jpg`.
- Add a resume as `public/resume.pdf` for the download button.
- Update page metadata in `src/routes/index.tsx` and `src/routes/__root.tsx`.

## Contact

- GitHub: [shivaprasad1235](https://github.com/shivaprasad1235/)
- LinkedIn: [tambalishivaprasad](https://www.linkedin.com/in/tambalishivaprasad/)
- Email: [tshivaprasad61@gmail.com](mailto:tshivaprasad61@gmail.com)
