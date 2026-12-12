# Pocket Gallery

## Project Overview

Pocket Gallery is a mobile application developed using
React Native, Expo and TypeScript.

The application allows users to search, explore and save
artworks from the Cleveland Museum of Art Open Access API.

## Features

- Search artworks by keyword.
- View artwork pictures, titles and artists.
- View detailed artwork information.
- Save favourite artworks using SQLite and Drizzle ORM.
- Access saved artwork information offline.
- Access locally downloaded artwork pictures offline.
- Remove saved artworks with confirmation.
- Enable large text mode.
- Enable high-contrast mode.
- Enable data-saving mode.
- Retain user settings after restarting.
- Manual pagination with 10 artworks per request.
- Loading, empty, error and success states.

## Technologies

- React Native
- Expo SDK 58
- TypeScript
- SQLite
- Drizzle ORM
- AsyncStorage
- Expo FileSystem
- Cleveland Museum of Art Open Access API

## Requirements

- Node.js
- npm
- Expo Go compatible with Expo SDK 58
- Smartphone or compatible emulator
- Internet connection for online artwork searches

## Installation

Clone the repository:

```bash
git clone https://github.com/mrsayed0700-netizen/pocket-gallery.git
```

Open the project directory:

```bash
cd pocket-gallery
```

Install dependencies:

```bash
npm install
```

## Running the Application

Start Expo:

```bash
npx expo start
```

Alternatively, use tunnel mode:

```bash
npx expo start --tunnel
```

On Windows PowerShell, if script execution is restricted:

```powershell
npm.cmd install
npx.cmd expo start --tunnel
```

Scan the QR code using your smartphone and open
the application in Expo Go.

## How to Use

1. Open the Search screen.
2. Enter a keyword, for example flowers.
3. Press Search.
4. Select an artwork to view its details.
5. Press Save artwork to save it locally.
6. Open Saved to view favourite artworks.
7. Open Settings to change accessibility preferences.

## Project Structure

- App.tsx - Application navigation
- api/ - Museum API integration
- components/ - Reusable UI components
- screens/ - Application screens
- hooks/ - State management
- db/ - SQLite database and Drizzle ORM
- services/ - Local image storage
- theme/ - Colours, typography and accessibility styles
- design/ - Digital design sketches
- docs/ - Project documentation

## User Personas

Raili:
A user with poor eyesight who benefits from large text,
high contrast and accessible navigation.

Mikko:
A user with limited mobile data and unreliable internet
who benefits from data-saving mode and offline access.

## Design Documentation

- [User personas and scenarios](docs/users.md)
- [Design decision records](docs/decisions.md)
- [Design sketches](design/)

## Data Source

Cleveland Museum of Art Open Access API:

https://openaccess-api.clevelandart.org/

## Limitations

- Internet access is required for new artwork searches.
- Some artworks may have missing information.
- Offline pictures require a successful local download.
- Data-saving mode skips automatic picture downloads.

## AI Use

ChatGPT was used to assist with development, code
generation, debugging, design documentation and
testing instructions.

## Repository

https://github.com/mrsayed0700-netizen/pocket-gallery
