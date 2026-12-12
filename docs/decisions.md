# Pocket Gallery – Design Decision Records

## D1 – Navigation

- Need: Users need simple navigation between Search, Saved and Settings.
- Options: Bottom navigation or hamburger menu.
- Choice: Bottom navigation with icons and text labels.
- Why: Visible navigation reduces memory load and supports recognition rather than recall.
- ISO 25010: Interaction capability (usability).
- Cost: Navigation occupies some screen space.
- Code: App.tsx.
- Evidence: Screenshot of the bottom navigation.

## D2 – Search Trigger

- Need: Users need to search artworks without unnecessary network requests.
- Options: Automatic search while typing or manual Search button.
- Choice: Manual Search button and keyboard submission.
- Why: Gives users control and reduces unnecessary data consumption.
- ISO 25010: Performance efficiency.
- Cost: Users must perform an additional action.
- Code: screens/SearchScreen.tsx, hooks/useArtworks.ts.
- Evidence: Search results and empty search test.

## D3 – Artwork Layout

- Need: Users need to identify artworks easily.
- Options: Grid layout or vertical list.
- Choice: Vertical list with picture, title and artist.
- Why: A consistent list improves readability and supports users with poor eyesight.
- ISO 25010: Interaction capability (usability).
- Cost: Fewer artworks are visible at the same time.
- Code: components/ArtworkCard.tsx.
- Evidence: Screenshot of artwork search results.

## D4 – Pagination

- Need: Reduce network usage and avoid loading too many artworks.
- Options: Infinite scrolling or manual Load more button.
- Choice: Manual pagination with 10 artworks per request.
- Why: Users control when additional data is downloaded.
- ISO 25010: Performance efficiency.
- Cost: Users must press Load more to see additional results.
- Code: api/artworks.ts, hooks/useArtworks.ts,
  screens/SearchScreen.tsx.
- Evidence: Screenshot of the Load more button.

## D5 – Artwork Details

- Need: Users need clear information about selected artworks.
- Options: Show all information in search results or use a separate detail screen.
- Choice: Separate detail screen showing image, title, artist, date, technique and description.
- Why: Visual hierarchy reduces information overload. Missing information is replaced with understandable fallback messages.
- ISO 25010: Interaction capability and reliability.
- Cost: Opening details requires an additional tap.
- Code: screens/DetailScreen.tsx.
- Evidence: Screenshot of artwork details.

## D6 – Save and Remove Artworks

- Need: Users need to save favourite artworks and prevent accidental removal.
- Options: Immediate removal, undo functionality or confirmation dialog.
- Choice: Save button and removal confirmation dialog.
- Why: Confirmation supports error prevention and user control.
- ISO 25010: Interaction capability (usability).
- Cost: Removing an artwork requires an additional confirmation.
- Code: screens/DetailScreen.tsx,
  screens/SavedScreen.tsx, db/savedArtworks.ts.
- Evidence: Screenshot of removal confirmation.

## D7 – Colour Theme

- Need: Users need readable text and sufficient visual contrast.
- Options: Fixed colour theme or adjustable colour theme.
- Choice: Normal dark-green and white theme with an optional black and yellow high-contrast theme.
- Why: Consistent colours support visual recognition. Adjustable contrast supports users with poor eyesight.
- ISO 25010: Interaction capability (usability).
- Cost: Multiple themes require additional development and testing.
- Code: theme/theme.ts, hooks/useSettings.ts,
  screens/SettingsScreen.tsx.
- Evidence: Screenshots of normal and high-contrast modes.
## D8 – Application Feedback States

- Need: Users need to understand what the application is doing.
- Options: Display only search results or provide separate feedback states.
- Choice: Initial, loading, success, empty and error states.
- Why: Visibility of system status helps users understand the current situation and reduces uncertainty.
- ISO 25010: Interaction capability and reliability.
- Cost: Additional state management and testing.
- Code: hooks/useArtworks.ts, screens/SearchScreen.tsx.
- Evidence: Loading, empty results and network error screenshots.

### State Table

| State | Situation | Application response |
|---|---|---|
| Initial | No search performed | Search instructions |
| Loading | Request in progress | Loading indicator |
| Success | Artworks received | Display artwork list |
| Empty | No matching artworks | No results message |
| Error | Network or API failure | Error and Try again button |

### State Diagram

```mermaid
stateDiagram-v2
    [*] --> Initial
    Initial --> Loading: Search
    Loading --> Success: Results received
    Loading --> Empty: No results
    Loading --> Error: Request failed
    Loading --> Loading: New search
    Success --> Loading: New search or Load more
    Empty --> Loading: New search
    Error --> Loading: Try again
```

## D9 – Error Handling and Recovery

- Need: Users need to recover from network failures and missing information.
- Options: Display technical errors or provide understandable messages with recovery actions.
- Choice: Friendly error messages, retry buttons and missing-data placeholders.
- Why: Error recovery helps users continue without restarting the application.
- ISO 25010: Reliability and interaction capability.
- Cost: Additional error handling and testing.
- Code: hooks/useArtworks.ts, screens/SearchScreen.tsx,
  screens/DetailScreen.tsx, screens/SavedScreen.tsx.
- Evidence: No-internet and no-results break-it tests.

## D10 – Accessibility

- Need: Raili needs readable information and accessible controls.
- Options: Fixed interface sizes or adjustable accessible interface.
- Choice: Large text, high contrast, large touch targets, accessibility labels and navigation icons with text.
- Why: Accessible controls reduce interaction difficulties and support recognition.
- ISO 25010: Interaction capability, particularly inclusivity.
- Cost: Larger controls occupy additional screen space.
- Code: theme/theme.ts, App.tsx,
  components/ArtworkCard.tsx, screens/SettingsScreen.tsx.
- Evidence: Large-text and high-contrast screenshots.

## D11 – User Settings

- Need: Users need to personalise the application and retain their preferences.
- Options: Temporary settings or persistent local settings.
- Choice: Persistent settings using AsyncStorage.
- Why: Users do not need to configure their preferences every time they open the application.
- ISO 25010: Interaction capability and functional suitability.
- Cost: Additional storage and state management.
- Code: hooks/useSettings.ts, screens/SettingsScreen.tsx,
  theme/theme.ts, App.tsx.
- Evidence: Settings persistence test after restarting.

## D12 – Data Storage and Fetching

- Need: Mikko needs access to saved artworks without a reliable internet connection.
- Options: Online-only storage or local database and image storage.
- Choice: Cleveland Museum of Art API for searching, SQLite with Drizzle for saved artwork information, AsyncStorage for settings and local file storage for downloaded pictures.
- Why: Local storage supports offline access. Manual pagination reduces network usage. AbortController cancels outdated search requests.
- ISO 25010: Reliability and performance efficiency.
- Cost: Additional local storage and database management.
- Code: api/artworks.ts, hooks/useArtworks.ts,
  db/schema.ts, db/database.ts, db/savedArtworks.ts,
  services/imageStorage.ts, hooks/useSettings.ts.
- Evidence: Offline artwork test and rapid search test.

### ER Diagram

```mermaid
erDiagram
    SAVED_ARTWORKS {
        integer id PK
        text title
        text artist
        text creation_date
        text technique
        text description
        text image_url
        text local_image_uri
        integer saved_at
    }
```

The saved_artworks table stores artwork information.
Downloaded pictures are stored separately in the local
file system. The local_image_uri field references the
stored picture.

User settings are stored separately in AsyncStorage.

## D13 – Application Architecture

- Need: The application code should be understandable and maintainable.
- Options: Keep all logic in App.tsx or separate responsibilities into modules.
- Choice: Layered architecture using screens, components, hooks, API, database, services and theme modules.
- Why: Separation of concerns makes the application easier to maintain, test and extend.
- ISO 25010: Maintainability, particularly modularity.
- Cost: More files and directories to manage.
- Code: App.tsx, screens/, components/, hooks/,
  api/, db/, services/, theme/.
- Evidence: Project folder structure and GitHub source code.

### Architecture Diagram

```mermaid
flowchart TD
    A[App.tsx] --> B[Screens]
    A --> H[Settings Hook]
    B --> C[Components]
    B --> D[Hooks]
    B --> F[Saved Artwork Repository]
    D --> E[API Layer]
    D --> F
    E --> I[Cleveland Museum API]
    F --> J[SQLite and Drizzle]
    F --> G[Image Storage Service]
    G --> K[Local File System]
    H --> L[AsyncStorage]
    H --> M[Theme]
    M --> B
    M --> C
```
## E1 – Large Text for Raili

- Need: Raili has poor eyesight and needs larger, readable text.
- Options: Fixed font sizes or adjustable font sizes.
- Choice: A Large text switch in Settings.
- Why: Personalisation supports accessibility and individual user needs. Larger text and touch targets make interaction easier.
- ISO 25010: Interaction capability (inclusivity).
- Cost: Larger text reduces the amount of information visible on the screen.
- Code: hooks/useSettings.ts, theme/theme.ts,
  screens/SettingsScreen.tsx, App.tsx.
- Evidence: Screenshots before and after enabling Large text.

## E2 – High Contrast for Raili

- Need: Raili needs clear visual differences between text, backgrounds and buttons.
- Options: Standard colour theme or optional high-contrast theme.
- Choice: High-contrast mode with a black background, white text and yellow highlights.
- Why: Strong visual contrast improves readability. Consistent colours and labelled icons support recognition.
- ISO 25010: Interaction capability (inclusivity).
- Cost: Additional theme development and accessibility testing.
- Code: theme/theme.ts, hooks/useSettings.ts,
  screens/SettingsScreen.tsx, App.tsx.
- Evidence: Screenshots of normal and high-contrast modes.

## E3 – Data Saving and Offline Access for Mikko

- Need: Mikko has limited mobile data and an unreliable internet connection.
- Options: Automatically download all pictures or allow users to control picture downloads.
- Choice: Data-saving mode, manual image loading,
  manual pagination and offline saved artworks.
- Why: Giving users control over downloads reduces unnecessary network usage. Local storage allows saved information to remain accessible without internet.
- ISO 25010: Performance efficiency and reliability.
- Cost: Pictures may be unavailable offline when data-saving mode is enabled. Local pictures also consume device storage.
- Code: components/ArtworkCard.tsx,
  screens/DetailScreen.tsx, screens/SavedScreen.tsx,
  db/savedArtworks.ts, services/imageStorage.ts,
  hooks/useSettings.ts.
- Evidence: Offline artwork test and data-saving mode screenshots.

## AI Use

ChatGPT was used to assist with application development,
code generation, debugging, design documentation and
testing instructions. The application was tested on
a physical iPhone by the student.
