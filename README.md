# TravelTrucks

**TravelTrucks** is a web application for browsing and booking campers. It allows users to explore
available vehicles, filter them by different criteria, view detailed information, and submit booking
requests.

[Live Demo](https://traveltrucks-ochre.vercel.app) ·
[GitHub Repository](https://github.com/konorezzova-spec/travel_trucks)

## Features

- **Camper Catalog** – browse available campers with detailed information.
- **Filtering** – search campers by location, vehicle type, transmission, and engine type.
- **Load More** – progressively load additional campers using infinite queries.
- **Camper Details** – view detailed information, specifications, and photo galleries.
- **Booking Form** – submit booking requests with form validation.
- **Form Persistence** – save booking form drafts in local storage and restore them after page
  reloads.
- **Notifications** – display success and error messages for user actions.
- **Responsive Design** – fluid layout with a maximum container width on desktop screens.

## Technologies

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **UI:** React 19
- **Data Fetching & Caching:** TanStack Query v5
- **HTTP Client:** Axios
- **State Management:** Zustand (Persist Middleware)
- **Form Handling:** Formik
- **Form Validation:** Yup
- **Styling:** CSS Modules
- **UI Components:** React Icons, Swiper
- **Notifications:** React Hot Toast

## Technical Implementation

- Used Next.js App Router and file-based routing, including dynamic routes.
- Implemented server-side data prefetching and client-side hydration with TanStack Query.
- Used `useInfiniteQuery` for paginated data fetching and Load More functionality.
- Implemented API requests through Axios and Next.js API routes.
- Managed booking form draft state with Zustand Persist.
- Implemented form validation with Formik and Yup.
- Added loading, error, and not-found states for better user experience.
- Created a responsive layout using CSS Modules.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/konorezzova-spec/travel_trucks.git
   ```

2. Navigate to the project directory:

   ```bash
   cd travel_trucks
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

Create a `.env.local` file in the root directory of the project and add the following environment
variables:

```env
SITE_URL=http://localhost:3000/
NEXT_PUBLIC_API_URL=http://localhost:3000/
API_URL=https://campers-api.goit.study
```

| Variable              | Description                                   |
| --------------------- | --------------------------------------------- |
| `SITE_URL`            | Base URL of the application                   |
| `NEXT_PUBLIC_API_URL` | Public API URL used by the client             |
| `API_URL`             | Backend API URL used for server-side requests |

### Available Scripts

| Command         | Description                   |
| --------------- | ----------------------------- |
| `npm run dev`   | Starts the development server |
| `npm run build` | Creates a production build    |
| `npm run start` | Starts the production server  |
| `npm run lint`  | Runs ESLint                   |

## Author

## Author

This is an individual educational project developed to practice modern frontend development with
Next.js, React, and TypeScript.

**Yuliia Zaika** — Junior Full-Stack Developer

- GitHub: [@konorezzova-spec](https://github.com/konorezzova-spec)
- LinkedIn: [LinkedIn Profile](https://www.linkedin.com/in/yuliia-zaika)
