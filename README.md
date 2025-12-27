# Mini CRM - Student Lead Manager

React Native Mini App for managing student leads.

## Features

*   **Lead List**: View all student leads in a scrollable list.
*   **Add Lead**: Add new students with validation (Name, Email, Phone, Course).
*   **Lead Details**: View full details of a student.
*   **Delete Lead**: Remove a student from the list.
*   **Persistence**: Data is saved locally using AsyncStorage, so it persists after closing the app.

## Tech Stack

*   **React Native** (Functional Components, Hooks)
*   **React Navigation** (Stack Navigator)
*   **AsyncStorage** (Local Data Persistence)
*   **Context API** (State Management)

## Project Structure

```
src/
  components/   # Reusable UI components (Button, Input, LeadCard)
  context/      # State management (LeadContext)
  navigation/   # Navigation setup
  screens/      # App screens (LeadList, AddLead, LeadDetail)
App.js          # Entry point
```

## Setup & Run

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run on Android**:
    ```bash
    npm run android
    ```

3.  **Run on iOS**:
    ```bash
    npm run ios
    ```

## Validation Rules

*   **Name**: Required
*   **Email**: Required & Valid Email Format
*   **Phone**: Required & Minimum 10 digits
*   **Course**: Required
