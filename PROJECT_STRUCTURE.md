# Spacekart Project Structure

This document outlines the complete project structure for the Spacekart application.

## Project Overview

Spacekart is a platform for renting and booking various types of spaces (parking, storage, warehouses, etc.). The application is built with React and uses Context API for state management.

## Folder Structure

```
src/
├── assets/
│   ├── images/      # Image assets
│   ├── icons/       # Icon assets
│   └── logos/       # Logo assets
│
├── components/      # Reusable UI components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── SpaceCard.jsx
│   ├── BookingCard.jsx
│   ├── Button.jsx
│   ├── Input.jsx
│   ├── Loader.jsx
│   └── Modal.jsx
│
├── pages/           # Page components
│   ├── Home/
│   ├── Auth/
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── Space/
│   │   ├── SpaceDetails.jsx
│   │   ├── CreateSpace.jsx
│   │   └── EditSpace.jsx
│   ├── Booking/
│   │   ├── MyBookings.jsx
│   │   └── HostBookings.jsx
│   ├── Profile/
│   ├── Search/
│   ├── Hosting/
│   └── NotFound.jsx
│
├── layouts/         # Layout components
│   ├── MainLayout.jsx
│   └── DashboardLayout.jsx
│
├── routes/          # Routing configuration
│   ├── AppRoutes.jsx
│   └── PrivateRoute.jsx
│
├── services/        # API service stubs (to be implemented)
│   ├── api.js
│   ├── auth.service.js
│   ├── space.service.js
│   └── booking.service.js
│
├── context/         # Context API providers
│   ├── AuthContext.jsx
│   └── SpaceContext.jsx
│
├── hooks/           # Custom React hooks
│   ├── useAuth.js
│   ├── useFetch.js
│   └── useDebounce.js
│
├── utils/           # Utility functions
│   ├── formatDate.js
│   ├── formatPrice.js
│   └── constants.js
│
├── App.jsx          # Main App component
├── main.jsx         # Entry point
└── index.css        # Global styles
```

## Key Features Implemented

### 1. Authentication
- Login and Registration pages
- AuthContext for managing user authentication state
- Private routes for protected pages

### 2. Space Management
- Homepage with space listings and categories
- Space details page with booking functionality
- Create space multi-step form (Basics → The Space → Availability → Earning)
- Edit space functionality
- Search and filter spaces

### 3. Booking System
- My Bookings page (for renters)
- Host Bookings page (for space owners)
- Booking cards with details

### 4. User Profile
- Profile page for managing user information

### 5. Hosting
- Hosting dashboard to manage created spaces

## Components

### Reusable Components
- **Button**: Customizable button with variants (primary, secondary, outline, ghost)
- **Input**: Form input with label, error handling, and icon support
- **SpaceCard**: Card component for displaying space listings
- **BookingCard**: Card component for displaying booking information
- **Navbar**: Navigation bar with search and user menu
- **Footer**: Footer component
- **Loader**: Loading spinner component
- **Modal**: Modal dialog component

## Context API

### AuthContext
- Manages user authentication state
- Provides login, register, logout functions
- Stores user data in localStorage

### SpaceContext
- Manages spaces and bookings data
- Provides CRUD operations for spaces
- Handles booking creation and management
- Manages filters and search state

## Routing

- Public routes: Home, Login, Register, Search, Space Details
- Private routes: Bookings, Profile, Hosting, Create/Edit Space
- 404 page for unmatched routes

## Services (Stubs)

All service files are created as stubs with TODO comments. They need to be connected to actual API endpoints:

- `auth.service.js`: Authentication API calls
- `space.service.js`: Space management API calls
- `booking.service.js`: Booking management API calls
- `api.js`: Base API configuration and request wrapper

## Next Steps

1. **Connect Services**: Implement actual API calls in service files
2. **Add Images**: Add actual images to `assets/images/` directory
3. **Map Integration**: Integrate map component in Search page
4. **Calendar Component**: Implement calendar component for date selection
5. **Image Upload**: Implement file upload functionality for space photos
6. **Form Validation**: Add comprehensive form validation
7. **Error Handling**: Improve error handling and user feedback
8. **Responsive Design**: Test and improve mobile responsiveness

## Running the Application

```bash
npm install
npm run dev
```

The application will be available at `http://localhost:5173` (default Vite port).

## Notes

- All API calls are currently mocked in Context providers
- Service files contain stub functions that throw errors (as requested)
- The application uses React Router for navigation
- Context API is used for state management instead of external state management libraries
- All components follow the design patterns shown in the UI mockups
