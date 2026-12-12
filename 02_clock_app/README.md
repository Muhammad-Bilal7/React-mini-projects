⏰ Modern Analog Clock

A modern, responsive analog and digital clock built with React.js and Tailwind CSS. It displays real-time local time with automatically moving clock hands and a clean blue gradient interface.

✨ Features

Real-time clock functionality.
Analog clock with dynamically rotating hour, minute, and second hands.
Digital time display with AM/PM format.
Automatically updated date.
White clock hands and numbers.
Beautiful gradient circular design.
Responsive layout for mobile, tablet, and desktop.
Separated clock logic using a custom React Hook.

🛠️ Technologies Used

React.js
JavaScript (ES6+)
Tailwind CSS
SVG
React Hooks (useState, useEffect)

📂 Project Structure

text
src/
├── components/
│   └── Clock.jsx
│
├── hooks/
│   └── useClock.js
│
├── App.jsx
└── main.jsx

🧠 How It Works

The project uses a custom React Hook called useClock.js to separate the clock's functionality from its UI.

useState() stores the current time.
useEffect() manages the clock timer.
setInterval() updates the time every second.
SVG transformations rotate the clock hands.
JavaScript Date methods provide the current time and date.

🎯 Learning Objectives

This project helped me practice:
React functional components.
Creating reusable custom hooks.
Managing state and side effects.
Working with SVG elements.
Dynamic styling with Tailwind CSS.
Separating application logic from UI components.
Building responsive user interfaces.

🚀 Future Improvements

Smooth continuous clock hand animations.
12-hour and 24-hour format switching.
Dark and light themes.
Customizable clock colors.
Multiple timezone support.
Interactive clock settings.

Author: Muhammad Bilal


⭐ If you like this project, consider giving the repository a star!