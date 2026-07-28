# 🚀 Startup Idea Evaluator

A mobile app where users submit startup ideas, get a fun AI-generated rating, vote on others’ ideas, and see a leaderboard of top ideas. Built with React Native (Expo) + TypeScript.

## Features
- **Submit Idea** – form with name, tagline, description; generates a semi‑believable AI rating (0-100) with feedback.
- **Idea Listing** – sort by rating or votes, expand description, upvote (one per idea per device), swipe to share.
- **Leaderboard** – top 5 ideas with medal badges and gradient cards.
- **Dark Mode** – persists preference via AsyncStorage.
- **Toast Notifications** – on submit, vote, errors.
- **Share** – share idea details via native share sheet.
- **Custom Fonts** – Inter & Poppins for a polished look.
- **Persistent Storage** – all data saved locally with Zustand + AsyncStorage.

## Tech Stack
- React Native (Expo)
- TypeScript
- Zustand (state management)
- AsyncStorage (persistence)
- React Navigation (bottom tabs)
- React Native Paper (components)
- Expo Linear Gradient, Vector Icons
- React Native Gesture Handler + Reanimated (swipe)
- React Native Share
- React Native Toast Message

## How to Run Locally
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Place font files (Inter and Poppins) in assets/fonts/.
4. Start the Expo development server:
   ```bash
   npm start
   ```
