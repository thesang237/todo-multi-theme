# TODO Multi-Theme App

A modern, responsive TODO application built with Next.js, featuring a sophisticated multi-theme system and beautiful animations.

## Features

- ✨ **Multi-Theme System**: 5 beautifully designed themes (Light, Dark, Neobrutalism, Retro WinXP, Futuristic)
- 🎨 **Modern UI**: Clean, shadcn-inspired design with Tailwind CSS
- 🚀 **Smooth Animations**: GSAP-powered animations for enhanced UX
- 💾 **Local Storage**: Data persistence without authentication
- 📱 **Responsive Design**: Works seamlessly on all devices
- 🔄 **Real-time Updates**: Instant state management with React hooks

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **Animations**: GSAP
- **Icons**: Heroicons
- **State Management**: React Context + Custom Hooks
- **TypeScript**: Full type safety

## Getting Started

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Run development server**:

   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Theme System

The app includes 5 carefully crafted themes:

- **Light**: Clean, minimal design with subtle shadows
- **Dark**: Elegant dark mode with high contrast
- **Neobrutalism**: Bold, high-contrast design with thick borders
- **Retro WinXP**: Nostalgic Windows XP-inspired interface
- **Futuristic**: Modern, sleek design with gradient accents

Each theme affects:

- Color palette
- Typography (font family, size, weight)
- Spacing and padding
- Border styles and radius
- Shadow effects
- Overall visual aesthetic

## Project Structure

```
src/
├── app/                 # Next.js App Router
├── components/          # React components
├── contexts/           # React Context providers
├── hooks/              # Custom React hooks
├── lib/                # Utilities and types
└── styles/             # Global styles
```

## Features

- **Add Todos**: Floating action button with modal
- **Edit Todos**: Inline editing in bottom sheet
- **Delete Todos**: Confirmation with visual feedback
- **Toggle Status**: Check/uncheck todos
- **Filter Views**: All, Active, Completed
- **Statistics**: Real-time counts and insights
- **Theme Switching**: Instant theme changes with smooth transitions

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License
