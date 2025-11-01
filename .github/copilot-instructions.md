# Copilot Instructions for Project

## Project Overview
This is a React-based personal portfolio website built with TypeScript, Vite, and TailwindCSS. The project follows a component-based architecture with modern React practices.

## Architecture and Structure
- **Component Structure**: Components are organized in `src/components/` with each major section as a separate component (e.g., `Hero.tsx`, `About.tsx`, `Projects.tsx`)
- **Styling**: Uses TailwindCSS for styling with a dark theme base (`bg-slate-900`)
- **Key Dependencies**:
  - `framer-motion`: For animations and transitions
  - `@emailjs/browser`: For contact form functionality
  - `@supabase/supabase-js`: For backend data storage
  - `lucide-react`: For icons

## Development Workflow
```bash
# Start development server
npm run dev

# Type checking
npm run typecheck

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Project Conventions
1. **Component Structure**:
   - Each section of the portfolio is a standalone component
   - Components are exported as default exports
   - Main layout orchestration happens in `App.tsx`

2. **TypeScript Configuration**:
   - Strict type checking enabled (see `tsconfig.json`)
   - Separate configs for app (`tsconfig.app.json`) and node (`tsconfig.node.json`)

3. **Styling Approach**:
   - TailwindCSS utility classes for styling
   - Dark theme by default with slate color palette
   - Responsive design considerations in component classes

4. **Data Integration**:
   - Supabase integration for data storage
   - EmailJS for contact form functionality

## Common Patterns
- Components follow a top-down organization in `App.tsx`
- Each major section (Hero, About, Projects, etc.) is self-contained
- External services (Supabase, EmailJS) should be configured with appropriate environment variables

## Key Files and Directories
- `src/App.tsx`: Main application component and layout structure
- `src/components/`: All individual section components
- `src/assets/`: Static assets and resources
- `vite.config.ts`: Build and development configuration
- `tailwind.config.js`: TailwindCSS customization

## Best Practices
1. Keep components focused on a single responsibility
2. Use TypeScript types for component props
3. Follow TailwindCSS class naming conventions
4. Ensure responsive design considerations in all components