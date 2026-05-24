# QR Management Platform Frontend

 frontend application for a Smart QR Management Platform built using React, Vite, and Tailwind CSS.

The platform provides QR code generation, QR code scanning, dashboard analytics, and responsive management interfaces with a clean and scalable SaaS-style architecture.

---

# Tech Stack

## Frontend
- React
- Vite
- Tailwind CSS
- React Router DOM
- Zustand
- React Hook Form
- Axios

## QR Features
- qrcode.react
- html5-qrcode

---

# Core Features

- QR code generation with live preview
- Camera-based QR code scanning
- Responsive dashboard interface
- Authentication UI
- Sidebar navigation system
- Reusable component architecture
- Mobile responsive design
- Tailwind CSS-based styling

---

# Getting Started

## Prerequisites

- Node.js v16 or higher
- npm

## Installation

Clone the repository:

```bash
git clone <repository-url>
cd qr-management-frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Development server:

```text
http://localhost:5173
```

---

# Project Structure

```text
src/
├── api/
├── assets/
├── components/
├── forms/
├── hooks/
├── layouts/
├── pages/
├── routes/
├── store/
├── utils/
├── App.jsx
├── main.jsx
└── index.css
```

---

# Application Pages

## Login
Authentication interface for user access.

## Dashboard
Analytics dashboard with QR statistics and activity overview.

## QR Generator
Generate QR codes dynamically with real-time preview support.

## QR Scanner
Scan QR codes directly using the device camera.

---

# Available Scripts

## Run Development Server

```bash
npm run dev
```

## Create Production Build

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

---

# Environment Variables

Create a `.env` file in the root directory.

Example:

```env
VITE_API_URL=http://localhost:3001/api
```

---

# Main Dependencies

- react
- react-dom
- react-router-dom
- tailwindcss
- zustand
- axios
- react-hook-form
- qrcode.react
- html5-qrcode

---

# Application Routes

```text
/              → Login
/ dashboard    → Dashboard
/ generator    → QR Generator
/ scanner      → QR Scanner
```

---

# Troubleshooting

## Install Dependencies

```bash
npm install
```

## Run Application

```bash
npm run dev
```

## Reinstall Dependencies

```bash
rm -rf node_modules package-lock.json
npm install
```

---

# License

MIT License

