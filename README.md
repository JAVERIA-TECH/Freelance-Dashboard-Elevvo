# FreelanceHub Dashboard

A modern and responsive freelance management dashboard built with React. The application provides a clean interface for monitoring projects, managing tasks, viewing earnings, tracking recent activity, and managing user preferences.

> **Note:** This repository is a portfolio/demo project and uses fictional sample data. It does not contain real client, financial, account, or organizational data.

## Introduction

Freelancers often need to manage multiple projects, deadlines, tasks, payments, and activities from different places. FreelanceHub Dashboard brings these common management needs together into a single, intuitive dashboard interface.

The project demonstrates how a React application can organize dashboard metrics, project information, task management, activity tracking, charts, and settings into a responsive user experience.

## Overview

FreelanceHub Dashboard is a frontend-only React application currently powered by local mock data.

The dashboard presents:

* An overview of projects and tasks
* Earnings and performance metrics
* Monthly earnings visualization
* Recent activity
* Project status tracking
* Task status and deadlines
* User settings
* Light and dark themes
* Responsive layouts for different screen sizes

The current implementation focuses on frontend UI, component organization, state management, and data visualization.

## Features

### Dashboard

* Summary cards for projects, earnings, and tasks
* Monthly earnings chart
* Recent activity section
* Clean dashboard layout
* Responsive design

### Project Management

* View project information
* Track project status
* Display project deadlines
* Organize projects in a structured interface

### Task Management

* View assigned tasks
* Associate tasks with projects
* Track task status
* Display task deadlines

### User Settings

* User profile interface
* Account information display
* Settings page
* Theme preferences

### Theme Support

* Light theme
* Dark theme
* Smooth theme transitions
* Responsive interface

### User Experience

* Modern dashboard design
* Interactive navigation
* Icons using Lucide React
* Data visualization using Recharts
* Responsive layout for desktop and smaller screens

## Purpose

The primary purpose of this project is to demonstrate the development of a modern dashboard application using React.

It can be used as:

* A frontend development portfolio project
* A dashboard UI reference
* A React learning project
* A starting point for a larger freelance management application
* A demonstration of data visualization and responsive UI development

The application currently uses fictional/mock data and is not connected to a production backend or real financial system.

## Tools and Technologies

### Frontend

* **React 19** — User interface development
* **JavaScript (ES6+)** — Application logic
* **CSS** — Custom styling and responsive layouts
* **Tailwind CSS** — Utility-based styling support
* **Lucide React** — Interface icons
* **Recharts** — Charts and data visualization

### Development Tools

* **Create React App**
* **Node.js**
* **npm**
* **Git**
* **GitHub**

## Project Structure

```text
freelance-dashboard/
├── public/
│   ├── favicon.ico
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
│
├── src/
│   ├── App.css
│   ├── App.js
│   ├── index.css
│   └── index.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

* Node.js
* npm
* Git

### Installation

Clone the repository:

```bash
git clone https://github.com/JAVERIA-TECH/Price-Calculator.git
```

Move into the project directory:

```bash
cd Price-Calculator
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

The application will normally be available at:

```text
http://localhost:3000
```

## Available Scripts

### `npm start`

Runs the application in development mode.

### `npm test`

Runs the test suite.

### `npm run build`

Creates an optimized production build.

## Data and Privacy

This public repository is intended for demonstration and portfolio purposes.

All application data should be treated as sample/demo data. No production credentials, API keys, passwords, private keys, client records, or confidential organizational information should be committed to this repository.

If the project is later connected to a backend or external services, sensitive configuration should be stored using environment variables and should never be committed to Git.

## Future Improvements

Potential future improvements include:

* Backend API integration
* Database support
* Authentication
* Persistent project and task storage
* Real-time notifications
* Advanced financial analytics
* User roles and permissions
* Project filtering and search
* Task creation and editing
* Production deployment

## License

This project is provided as a portfolio/demo application.
