# Equipment Tracker – Pitronix Assignment

## Project Overview

The Equipment Tracker is a responsive React-based web application developed as part of the Pitronix Junior Frontend Developer assignment.

The application helps users manage equipment records by allowing them to add, view, update, delete, search and filter equipment details through a simple and user-friendly dashboard.

## Features

- Dashboard displaying total equipment count.
- Equipment status summary: Active, Under Maintenance and Inactive.
- Add new equipment records.
- Edit existing equipment details.
- Delete equipment with confirmation.
- Automatically generated equipment IDs.
- Automatically created date for new records.
- Form validation for required fields.
- Equipment name validation with a maximum of 100 characters.
- Unique serial number validation.
- Search equipment by name or serial number.
- Filter equipment by status.
- Combined search and status filtering.
- Save records using browser localStorage.
- Data persistence after refreshing the page.
- Success and error messages.
- Empty state and no-search-results messages.
- Responsive design for desktop and mobile screens.
- Keyboard accessibility improvements.
- Reusable React components.

## Technologies Used

- React.js
- JavaScript (ES6+ / JSX)
- HTML5
- CSS3
- Bootstrap
- React Icons
- Vite
- Browser localStorage

## Requirements

Before running the project, make sure you have:

- Node.js installed.
- npm (Node Package Manager).
- Visual Studio Code or another code editor.
- A modern web browser.

## Installation and Setup

Follow these steps to run the project locally.

### 1. Clone or Download the Project

Download the project or clone the GitHub repository.

### 2. Open the Project

Open the project folder in Visual Studio Code.

### 3. Open the Terminal

Open the integrated terminal in VS Code.

### 4. Install Dependencies

Run the following command:

```bash
npm install
```

### 5. Start the Development Server

Run:

```bash
npm run dev
```

### 6. Open the Application

Open the local URL displayed in the terminal, usually:

`http://localhost:5173/`

## Production Build

To create an optimized production build, run:

```bash
npm run build
```

The generated production files are stored in the `dist` folder.

## Project Structure

```text
equipment-tracker/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── Header.jsx
│   │   ├── DashboardCards.jsx
│   │   ├── EquipmentTable.jsx
│   │   └── EquipmentForm.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## Component Description

| Component | Responsibility |
|---|---|
| App.jsx | Main application logic, state management and equipment operations. |
| Sidebar.jsx | Displays sidebar navigation. |
| Header.jsx | Displays the dashboard header, notifications and profile menu. |
| DashboardCards.jsx | Displays equipment statistics. |
| EquipmentTable.jsx | Displays equipment records, search, filtering and action buttons. |
| EquipmentForm.jsx | Handles the Add Equipment and Edit Equipment form interface. |

## Equipment Fields

Each equipment record contains the following information:

- Equipment ID
- Equipment Name
- Serial Number
- Category
- Status
- Location
- Created Date

### Available Categories

- Electrical
- Mechanical
- Other

### Available Statuses

- Active
- Under Maintenance
- Inactive

## React State Management

React `useState` is used to manage:

- Equipment records.
- Form input values.
- Form validation errors.
- Search terms.
- Status filters.
- Success and error messages.
- Add and edit form visibility.

React `useEffect` is used to load and save equipment records through browser localStorage.

The application is divided into reusable components to improve code organization, readability and maintainability.

## Data Storage

Equipment records are stored in the browser's localStorage using the following key:

`pitronix_equipment`

This allows equipment records to remain available after refreshing the page in the same browser.

The application does not require a backend or database server.

## Validation and Error Handling

The application includes the following validation:

- Equipment name is required.
- Equipment name cannot exceed 100 characters.
- Serial number is required.
- Serial number must be unique.
- Category and status must have valid selections.
- Location is required.
- Validation messages are displayed for invalid fields.
- Storage errors are handled with user feedback.

## Assumptions and Limitations

- The application is designed for a single-user local environment.
- Equipment data is stored in browser localStorage.
- No backend, database server or authentication is implemented.
- Clearing browser storage may remove saved equipment records.
- Data is not automatically shared between different browsers or devices.
- The application requires a modern browser with localStorage support.

## Manual Testing Checklist

The following features should be verified before submission:

- [ ] Dashboard displays equipment summary.
- [ ] Add a new equipment record.
- [ ] Verify required field validation.
- [ ] Verify equipment name length validation.
- [ ] Verify duplicate serial number validation.
- [ ] Edit an existing equipment record.
- [ ] Delete an equipment record after confirmation.
- [ ] Search by equipment name.
- [ ] Search by serial number.
- [ ] Filter equipment by status.
- [ ] Test search and status filter together.
- [ ] Refresh the page and verify saved records.
- [ ] Verify empty equipment state.
- [ ] Verify no matching search results message.
- [ ] Test the application on mobile screen size.
- [ ] Test keyboard navigation.
- [ ] Run the production build successfully.

## AI Assistance and Learning Resources

- Used ChatGPT for step-by-step coding guidance, debugging, understanding React concepts and improving application structure.
- Referred to React, Vite, Bootstrap and JavaScript documentation.
- Used AI suggestions as learning guidance and tested the implementation locally.
- Reviewed and modified the code during development to understand the application functionality.

## Developer

Developed as part of the **Pitronix Junior Frontend Developer Assignment**.

## Time Spent

Update this section with the actual total time spent on planning, development, testing and documentation.


