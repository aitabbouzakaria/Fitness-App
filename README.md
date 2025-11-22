# FitPro - Fitness App 💪

A modern, beautiful fitness tracking application built with React and Tailwind CSS. Track your workouts, monitor your progress, and achieve your fitness goals!

## Features

- 🏋️ **Workout Programs**: Choose from various workout programs (Strength, Cardio, Flexibility)
- ⏱️ **Live Timer**: Real-time workout timer with rest periods
- 📊 **Progress Tracking**: Monitor your workouts, calories burned, and streaks
- 🏆 **Achievements**: Unlock achievements as you progress
- 📈 **Statistics**: View detailed weekly progress charts
- 🎨 **Modern UI**: Beautiful gradient designs and smooth animations

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd Fitness-App
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173` (or the port shown in your terminal)

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the app for production
- `npm run preview` - Preview the production build

## Project Structure

```
Fitness-App/
├── src/
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # Application entry point
│   └── index.css        # Global styles with Tailwind
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── tailwind.config.js   # Tailwind CSS configuration
├── postcss.config.js    # PostCSS configuration
└── README.md            # This file
```

## Technologies Used

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library

## Features Overview

### Home View
- Quick stats overview (streak, calories, workouts)
- Today's challenge workout
- Browse workout programs by category
- View completed workouts

### Workout Detail View
- Detailed workout information
- Exercise list with duration and sets
- Start workout button

### Active Workout View
- Circular timer with progress
- Exercise information
- Pause/Resume functionality
- Skip exercise option
- Rest period between exercises

### Workout Complete View
- Celebration screen
- Workout statistics
- Options to return home or view progress

### Stats View
- Total workouts, calories, minutes, and streak
- Weekly progress chart
- Achievement system with progress tracking

## Customization

You can easily customize the app by:
- Modifying workout programs in the `WORKOUT_PROGRAMS` array
- Adjusting exercises in the `EXERCISES` array
- Updating achievements in the `ACHIEVEMENTS` array
- Changing colors and styles in Tailwind classes

## License

This project is open source and available for personal use.

## Contributing

Feel free to fork this project and submit pull requests for any improvements!

---

Made with ❤️ and 💪


