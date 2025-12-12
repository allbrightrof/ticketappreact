🎟️ Stage 2 — Ticket Management Web App (React Version)
🧠 Frameworks and Libraries

React (via Vite)

Tailwind CSS (for styling)

React Router DOM (for routing)

LocalStorage (for session & data persistence)
⚙️ Setup & Run Instructions

Clone the repository:

git clone <your_repo_link>
cd stage2-ticketapp-react


Install dependencies:

npm install


Start development server:

npm run dev

🧩 App Overview

This app simulates a complete Ticket Management System featuring:

✅ Landing Page (with hero wave and decorative circles)

🔐 Authentication Pages (Login & Signup with validation)

📊 Dashboard (showing total, open & resolved tickets)

🧾 Ticket CRUD Operations (Create, View, Edit, Delete)

All pages follow a 1440px max-width centered layout and remain fully responsive.

🔑 Authentication

Session key: ticketapp_session (stored in localStorage)

Only authenticated users can access Dashboard & Ticket Management screens.

Logout clears the session and redirects to the landing page.
🔑 Authentication

Session key: ticketapp_session (stored in localStorage)

Only authenticated users can access Dashboard & Ticket Management screens.

Logout clears the session and redirects to the landing page.

📦 Ticket Storage

Tickets are stored locally under the key: ticketapp_tickets

Fields validated:

title (required)

status (must be one of: open, in_progress, closed)

description / priority (optional but validated)

🧪 Test Credentials
email: test@ticketapp.com
password: Password123!

♿ Accessibility

Semantic HTML structure

Alt text for images/icons

Focus-visible outlines

Sufficient color contrast for status tags