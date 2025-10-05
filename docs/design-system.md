# CloudPuzzles.cc Design System

This document outlines the design system and theme configuration for CloudPuzzles.cc, an AI-powered research and content generation platform.

## Theme Configuration

### Color Palette

The theme uses a blue primary color with a comprehensive set of semantic colors:

- **Primary**: `hsl(221, 83%, 53%)` - A vibrant blue for primary actions and highlights
- **Secondary**: `hsl(240, 4.8%, 95.9%)` - A light gray for secondary elements
- **Background**: `hsl(0, 0%, 100%)` - White background in light mode
- **Foreground**: `hsl(240, 10%, 3.9%)` - Dark gray for text
- **Accent**: `hsl(240, 4.8%, 95.9%)` - Light gray for accents
- **Muted**: `hsl(240, 4.8%, 95.9%)` - Light gray for muted elements
- **Destructive**: `hsl(0, 84.2%, 60.2%)` - Red for destructive actions

In dark mode:
- **Background**: `hsl(240, 10%, 3.9%)` - Dark gray background
- **Foreground**: `hsl(0, 0%, 98%)` - Light gray for text

### Brand Variants

For AI-specific components, we have specialized color variants:

- **Research**: Blue gradients (`from-blue-50 to-indigo-50` in light mode)
- **Blog**: Green gradients (`from-emerald-50 to-teal-50` in light mode)
- **Knowledge**: Purple gradients (`from-purple-50 to-violet-50` in light mode)
- **Analytics**: Amber gradients (`from-amber-50 to-orange-50` in light mode)

## Components

### Card Variants

- **Default Card**: Standard card component
- **AI Research Card**: Blue-themed for research content (`aiCardVariants({variant: 'research'})`)
- **AI Blog Card**: Green-themed for blog content (`aiCardVariants({variant: 'blog'})`)
- **AI Knowledge Card**: Purple-themed for knowledge base (`aiCardVariants({variant: 'knowledge'})`)
- **AI Analytics Card**: Amber-themed for analytics (`aiCardVariants({variant: 'analytics'})`)

### Badge Variants

- **Default Badge**: Standard badge styling
- **AI Badge**: Gradient blue badge for AI features
- **Research Badge**: Blue-themed badge (`aiBadgeVariants({variant: 'research'})`)
- **Blog Badge**: Green-themed badge (`aiBadgeVariants({variant: 'blog'})`)
- **Knowledge Badge**: Purple-themed badge (`aiBadgeVariants({variant: 'knowledge'})`)
- **Analytics Badge**: Amber-themed badge (`aiBadgeVariants({variant: 'analytics'})`)

## Usage Guidelines

### When to Use Variant Cards

- Use **Research Cards** for content related to research tools, deep research interface, and citations
- Use **Blog Cards** for content creation, editor interface, and blog posts
- Use **Knowledge Cards** for knowledge base items, saved content, and connection features
- Use **Analytics Cards** for dashboards, statistics, and usage data

### Dark Mode

The application supports both light and dark modes. The theme provider automatically detects system preference and can be toggled by the user. All components adapt to the current color scheme.

## Typography

The design system uses the Inter font family for both headings and body text to maintain consistency and readability.

## Spacing

Use the standard Tailwind spacing scale (xs: 0.5rem, sm: 0.75rem, md: 1rem, lg: 1.5rem, xl: 2rem, 2xl: 3rem) for consistent spacing throughout the application.

## Responsive Design

All components are designed to be responsive. Cards stack vertically on mobile and arrange in grids on larger screens. Typography scales appropriately across device sizes.