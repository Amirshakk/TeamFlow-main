# 🚀 TeamFlow - Project Management SaaS

A modern, high-end project management SaaS application built with React, TypeScript, and Tailwind CSS. Features a sleek matte-dark theme with vibrant blue accents, inspired by 21st.dev aesthetics.

![TeamFlow](https://img.shields.io/badge/TeamFlow-Project%20Management-blue)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2.2-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.5-38B2AC?logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-5.0.0-646CFF?logo=vite)

## ✨ Features

- **🎨 Modern UI/UX**: Sleek matte-dark theme with high border-radius cards and electric blue accents
- **📊 Interactive Dashboard**: Real-time KPI cards with animated counters, Recharts line charts, and leaderboard
- **📋 Kanban Board**: Fully functional drag-and-drop task management with priority badges
- **🔍 Command Palette**: Quick navigation with Ctrl+K (Cmd+K on Mac)
- **🔐 Authentication**: Professional login/register flow with protected routes
- **📱 Responsive Design**: Pixel-perfect layout from 4K monitors to mobile devices
- **⚡ Performance**: Optimized with Framer Motion for smooth micro-interactions
- **🎯 Mock Data**: Easy-to-edit mock data for showcasing all features

## 🛠 Tech Stack

- **Framework**: React 18.2 + Vite 5.0
- **Language**: TypeScript 5.2
- **Styling**: Tailwind CSS 3.3
- **Components**: Custom Shadcn/ui-inspired components
- **Icons**: Lucide React
- **Animation**: Framer Motion 10.16
- **Charts**: Recharts 2.10
- **Drag & Drop**: @hello-pangea/dnd 16.3
- **Notifications**: Sonner 1.2
- **Routing**: React Router DOM 6.20

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Amirshakk/TeamFlow.git
cd Team-manage
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory, ready for deployment to Vercel, Netlify, or any static hosting service.

## 📁 Project Structure

```
Team-manage/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ui/              # Base UI components (Button, Card, Input, etc.)
│   │   ├── layout/          # Layout components (Sidebar, Navbar)
│   │   └── command/         # Command palette
│   ├── features/            # Feature-based modules
│   │   ├── auth/           # Authentication pages
│   │   ├── dashboard/      # Dashboard with widgets
│   │   └── kanban/         # Kanban board
│   ├── contexts/            # React contexts (Auth)
│   ├── hooks/               # Custom React hooks
│   ├── data/                # Mock data
│   ├── lib/                 # Utility functions
│   └── App.tsx              # Main app component
├── public/                  # Static assets
└── package.json
```

## 🎨 Design System

### Color Palette

- **Background**: `#0D0D0D` (Deep Matte Black)
- **Cards**: `#1A1A1A` (Dark Grey)
- **Borders**: `#262626` (Subtle borders)
- **Primary/Accent**: `#5E5CE6` (Electric Blue)
- **Text**: `#FFFFFF` (Foreground) / `#A0A0A0` (Muted)

### Typography

- High border-radius cards (`rounded-2xl`)
- Glassmorphism effects on sidebar and navigation
- Subtle blue glow effects on primary actions

## 🔑 Key Features Explained

### Dashboard

- **KPI Cards**: Animated counters that count up from 0 to target value
- **Chart Widget**: Interactive Recharts line chart with gradient fills and glow effects
- **Leaderboard**: Team member rankings with avatars and points
- **Referral Widget**: Referral program status with copy-to-clipboard functionality

### Kanban Board

- Drag and drop tasks between "Todo", "In-Progress", and "Done" columns
- Task cards with priority badges (low/medium/high)
- Assignee avatars and due dates
- Smooth animations during drag operations

### Command Palette

Press `Ctrl+K` (or `Cmd+K` on Mac) to open the command palette for quick navigation.

## 📝 Mock Data

All data is stored in `src/data/mockData.ts`. You can easily modify:
- Tasks and their statuses
- Leaderboard rankings
- KPI values
- Chart data points
- Referral information

## 🚢 Deployment

### Vercel

1. Push your code to GitHub
2. Import the repository in Vercel
3. Vercel will automatically detect Vite and deploy

### Netlify

1. Build command: `npm run build`
2. Publish directory: `dist`
3. Deploy!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Amirshakk**
- GitHub: [@Amirshakk](https://github.com/Amirshakk)
- Repository: [TeamFlow](https://github.com/Amirshakk/TeamFlow)

---

Built with ❤️ using React, TypeScript, and Tailwind CSS

