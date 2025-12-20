# Katha - Marathi Story Generator

This is a React Native mobile application built with Expo that generates Marathi stories from user transcripts or descriptions.

## Features
- **Input**: Paste any text or transcript.
- **Simple/Advanced Modes**: Toggle between quick generation and detailed customization.
- **Advanced Options**: Customize Theme, Character Name, Location, Plot Twist, Ending, and Length.
- **Marathi Output**: Generates stories in Marathi language.

## Prerequisites
- Node.js installed on your computer.
- **Expo Go** app installed on your mobile device (available on Play Store and App Store).

## Setup

1.  **Install Dependencies**:
    Open a terminal in this folder and run:
    ```bash
    npm install
    ```

2.  **Configure API Key**:
    - Create a `.env` file in the root directory.
    - Add your Gemini API key: `EXPO_PUBLIC_GEMINI_API_KEY=your_api_key_here`.
    - *Note: Without a key, the app will return a mock story for testing purposes.*

## Running the App

1.  Start the development server:
    ```bash
    npx expo start
    ```

2.  **On Mobile**:
    - Open the **Expo Go** app.
    - Scan the QR code displayed in the terminal.
    - The app will load on your phone.

## Project Structure
- `App.js`: Main application entry point and UI.
- `src/components/AdvancedOptions.js`: Component for advanced settings inputs.
- `src/services/storyGenerator.js`: Logic for calling the AI API.
