# Pocket Gallery – User Requirements

## 1. Personas

### Persona 1: Raili

Raili has poor eyesight and enjoys exploring artwork. She needs an application that is easy to read and navigate. Small text, low contrast and small buttons make using mobile applications difficult for her.

**User needs:**
- Large and readable text.
- High-contrast colours.
- Large buttons.
- Screen reader support.
- Simple navigation.

### Persona 2: Mikko

Mikko wants to explore artwork while travelling. He sometimes has a poor internet connection and limited mobile data. He often uses his phone with one hand.

**User needs:**
- Low mobile data consumption.
- Access to saved artworks without internet.
- Easy one-handed navigation.
- Clear loading and error messages.
- Control over loading more results.

## 2. User Scenarios

### Raili's scenario

Raili opens Pocket Gallery and increases the text size in Settings. She searches for flower paintings, selects an artwork and reads its details. She saves the artwork to her favourites so that she can view it again later.

### Mikko's scenario

Mikko opens Pocket Gallery while travelling. He enables data-saving mode and searches for landscape paintings. He saves an artwork that he likes. When his internet connection becomes unavailable, he opens his saved artworks and views the artwork offline.

## 3. User Journey

The main user journey is searching for an artwork, viewing its details and saving it for later.

## 4. Test Tasks

### T1 – Search and view artwork

Task: Search for flower paintings and open one artwork.

Success criteria: Search results display a picture, title and artist. The selected artwork opens on the detail screen.

### T2 – Accessibility

Task: Increase the text size and enable high contrast in Settings.

Success criteria: Text remains readable, buttons remain accessible and the settings survive an application restart.

### T3 – Offline favourites

Task: Save an artwork, close the application, disable the internet connection and reopen the application.

Success criteria: The saved artwork and its locally stored details remain available without an internet connection.

## 5. Mermaid User Journey

```mermaid
journey
    title Exploring artwork in Pocket Gallery
    section Prepare
      Open application: 5: Raili, Mikko
      Adjust settings: 4: Raili, Mikko
    section Explore
      Enter search term: 5: Raili, Mikko
      Browse search results: 4: Raili, Mikko
      Open artwork details: 5: Raili, Mikko
    section Save
      Save favourite artwork: 5: Raili, Mikko
      Open saved artworks: 5: Raili, Mikko
      View saved artwork offline: 5: Raili, Mikko
```
