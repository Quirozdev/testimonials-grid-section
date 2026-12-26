# Testimonials Grid Section

A responsive testimonial grid built as a solution to [Frontend Mentor's Testimonials grid section challenge](https://www.frontendmentor.io/challenges/testimonials-grid-section-Nnw6J7Un7) using React, TypeScript, and Tailwind CSS.

[Live Demo](https://quirozdev.github.io/testimonials-grid-section/) · [Source Code](https://github.com/Quirozdev/testimonials-grid-section)

![Testimonials Grid Section preview](./docs/demo/demo-desktop.webp)

## Table of Contents

- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Overview](#overview)
  - [Features](#features)
  - [Responsive Design & Accessibility](#responsive-design--accessibility)
- [Demo](#demo)
- [Built With](#built-with)
- [Development Practices](#development-practices)
- [Author](#author)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- [pnpm](https://pnpm.io/)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Quirozdev/testimonials-grid-section.git
   cd testimonials-grid-section
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Start the development server:

   ```bash
   pnpm dev
   ```

   Open [http://localhost:5173](http://localhost:5173) to view the application.

4. Build for production (optional):

   ```bash
   pnpm build
   ```

5. Preview the production build locally (optional):

   ```bash
   pnpm preview
   ```

6. Run ESLint:

   ```bash
   pnpm lint
   ```

## Overview

### The challenge

The goal was to build a responsive testimonial grid section that closely matches the provided Frontend Mentor designs.

### Features

- Responsive testimonial grid with five testimonial cards.
- Individual card styles with different background colors and typography.
- Testimonial author details, including avatars, names, and roles.
- Decorative quotation pattern.
- Responsive grid positioning and column spanning across different screen sizes.

### Responsive Design & Accessibility

- Mobile-first responsive layouts.
- Single-column layout on mobile devices.
- Two-column layout on medium screens.
- Four-column layout on larger screens.
- Semantic HTML structure using `main`, `section`, and `article` elements.
- Descriptive alternative text for testimonial avatars and decorative images hidden from assistive technologies.

## Demo

### Desktop

![Desktop preview](./docs/demo/demo-desktop.webp)

### Tablet

![Tablet preview](./docs/demo/demo-tablet.webp)

### Mobile

![Mobile preview](./docs/demo/demo-mobile.webp)

## Built With

- [React](https://react.dev/) - UI library.
- [TypeScript](https://www.typescriptlang.org/) - Static type checking.
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework.
- [Vite](https://vite.dev/) - Frontend build tool.
- [pnpm](https://pnpm.io/) - Package manager.

## Development Practices

- Feature-based organization for testimonial components and related functionality.
- Reusable testimonial component with configurable style variants.
- Centralized testimonial data and TypeScript interfaces.
- Tailwind CSS v4 for responsive styling.
- ESLint and Prettier for code quality and formatting.

## Author

- GitHub - [@Quirozdev](https://github.com/Quirozdev)
