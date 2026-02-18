# 📘 Learning Planner App

A frontend web application designed to help users organize learning tasks, manage planned resources, and track progress through a clean and intuitive user interface.

## Overview

The Learning Planner App allows users to structure their learning workflow by creating collections, adding planned resources, and marking them as completed. A dynamic progress indicator provides visual feedback on learning progress, making it easier to stay organized and consistent.

The project focuses on UI structure, state management, and smooth user experience, without involving backend logic or content hosting.

## Features

- Create and manage learning collections
- Add planned resources (Article / Video / PDF / Link)
- Update resource status (Planned ↔ Completed)
- Real-time progress tracking with a dynamic progress bar
- Smooth page transitions and subtle UI animations
- Clean, distraction-free, and responsive layout

## Tech Stack

- React : Component-based UI architecture
- Context API : Centralized state management across the application
- React Router : Multi-page navigation and route-based UI flow
- Tailwind CSS : Styling, custom theming, responsiveness, and animations

## Application Flow

1. Landing Page
Entry point with animated UI and clear call-to-action.

2. Home Page
Users can create learning collections and view all existing ones.

3. Collection Details Page
Users add planned resources, update their status, and track progress visually through a progress bar.


### Landing Page
![Landing Page](src/screenshots/landing.png)

### Home-Collections
![Home](src/screenshots/home.png)

### Collection Details
![Details](src/screenshots/collection.png)


## State Management

Global state is managed using React Context API, handling:
- Collections
- Resources within collections
- Resource status updates
- Progress calculation
This ensures consistent data flow across all pages without prop drilling.

## UI & UX Focus

- Consistent design language across all pages
- Subtle animations for page entry and interactions
- Responsive layout optimized for different screen sizes
- Emphasis on clarity, usability, and visual hierarchy

## Getting Started

### Clone the repository
git clone <your-repo-link>
### Navigate to the project
cd project-folder-name
### Install dependencies
npm install
### Run the development server
npm run dev

## Feedback

Feedback and suggestions are welcome!
Feel free to explore the codebase and share your thoughts.