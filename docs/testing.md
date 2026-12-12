# Pocket Gallery – Testing Documentation

## 1. Testing Environment

- Device: Physical iPhone
- Platform: iOS
- Application: React Native and Expo SDK 58
- Testing tool: Expo Go
- Test date: 12 December 2026
- Before-test version: 0a4669c
- Final application improvement: 5fffb1c

## 2. User Testing

| ID | Task | Success criteria | Result |
|---|---|---|---|
| T1 | Search for flowers and open an artwork | Results and artwork details are displayed | Pass |
| T2 | Enable accessibility settings and restart | Settings remain enabled after restarting | Pass, student self-test |
| T3 | Save artwork and access it offline | Saved information and downloaded picture remain available | Pass, student self-test |

Independent participant feedback and task completion
times were not recorded.


## 3. Break-it Testing

| ID | Test | Expected result | Observed result |
|---|---|---|---|
| B1 | Search without internet | Error message and retry button | Pass: Error displayed and retry worked after reconnecting |
| B2 | Search for xyzabc | No results message | Pass: No results message displayed |
| B3 | Submit an empty search | Search button disabled | Pass: Search button disabled |
| B4 | Perform rapid searches | Application remains stable | Pass: No application crash observed |
| B5 | Remove saved artwork | Confirmation dialog displayed | Pass: Confirmation dialog displayed |


## 4. Before-and-After Comparison

Selected design decision: D1 – Navigation.

Before:
The bottom navigation used text labels.

After:
Search, Saved and Settings have both icons and text
labels.

Reason:
Icons and labels support recognition and make
navigation easier to understand.

Additional improvements:
- Updated safe area handling.
- Improved offline artwork save confirmation messages.

The updated navigation was checked on a physical iPhone.
No measured improvement in task completion time
was recorded.

## 5. Screenshot Evidence

[Application evidence PDF](evidence/Pocket-Gallery-Evidence.pdf)

| Page | Evidence |
|---|---|
| 1 | Artwork details |
| 2 | Artwork save confirmation |
| 3 | Saved artworks |
| 4 | Settings |
| 5 | Large text |
| 6 | High contrast |
| 7 | Data-saving mode |
| 8 | Saved artworks during reported offline test |
| 9 | Network error and retry button |
| 10 | Empty search results |
| 11 | Removal confirmation |
| 12 | Pagination |

## 6. Testing Limitations

Testing was performed on a physical iPhone.
Testing on Android devices was not documented.
Network data consumption was not measured.
Independent usability testing results were not recorded.
Full screen-reader testing was not documented.

## 7. AI Use

ChatGPT assisted with testing instructions,
debugging and documentation. The screenshots
were collected by the student from the application.
