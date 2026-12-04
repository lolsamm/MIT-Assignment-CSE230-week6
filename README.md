# Multi-Page Weather App

This is a React-based weather application built for the CSE 230 assignment. It uses React Router for client-side navigation and the Open-Meteo API for live weather data. 

## Features
- **Client-side Routing:** Uses React Router (Home, About, Contact) without full-page refreshes.
- **Live Weather Data:** Fetches live weather data using Axios when a city is selected.
- **Hidden Coordinates:** The latitude and longitude are passed silently via props.
- **Local Storage Persistence:** Saves the user's Celsius/Fahrenheit preference in the browser.
- **No API Keys:** This project uses Open-Meteo, which is a free, open-source weather API that does not require a sign-up or key.

## Setup Instructions
1. Clone the repository.
2. Run `npm install` to install dependencies (React, React Router, Axios).
3. Run `npm run dev` to start the application.
4. Open `http://localhost:5173` in your browser.

## API Choice
I chose Open-Meteo because it is free and does not require an API key or `.env` file, making it perfect for a client-side application.