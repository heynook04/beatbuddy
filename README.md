# BeatBuddy

BeatBuddy is a music recommendation platform that connects you with recommended friends based on your music taste. By analyzing your listening habits, BeatBuddy helps you discover new music and connect with others who share your sonic preferences.

---

##  Screenshots

| <img src="assets/discover.png" width="800" /> |
|:--:|
| *Discover Trending Music* |

| <img src="assets/album_details.png" width="800" /> |
|:--:|
| *Detailed Song & Album View* |

| <img src="assets/popular_albums.png" width="800" /> |
|:--:|
| *Popular Albums & Player* |

---

##  Tech Stack

BeatBuddy is built using a modern, scalable technology stack designed for real-time performance and seamless user experience.

### Frontend
*   **Next.js 15**: The React framework for the web, enabling fast server-side rendering and static site generation.
*   **React 19**: A JavaScript library for building user interfaces.
*   **TypeScript**: Typed superset of JavaScript for better code quality and maintainability.
*   **TailwindCSS**: A utility-first CSS framework for rapid UI development.
*   **Shadcn UI**: Beautifully designed components built with Radix UI and Tailwind CSS.
*   **Framer Motion**: A production-ready motion library for React.

### Backend
*   **Django**: High-level Python web framework for rapid development.
*   **Django REST Framework**: A powerful and flexible toolkit for building Web APIs.
*   **Simple JWT**: JSON Web Token authentication for Django REST Framework.

### Data & Streaming
*   **Apache Kafka**: Distributed event streaming platform for real-time data pipelines (handling music streams and user activities).
*   **Redis**: In-memory data structure store, used as a database, cache, and message broker.
*   **PostgreSQL**: Powerful, open source object-relational database system.

### External APIs & Integrations
*   **Spotify Web API**: Used to fetch music data, playlists, and user listening history.
*   **eSewa**: Integrated digital wallet for payment processing.

---

##  Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites
*   Node.js (v18 or higher)
*   Python (v3.8 or higher)
*   Redis
*   Kafka
*   PostgreSQL

### Installation

#### 1. Clone the repository
```bash
git clone https://github.com/yourusername/beatbuddy.git
cd beatbuddy
```

#### 2. Backend Setup
Navigate to the server directory and set up the Python environment.

```bash
cd server
python -m venv venv
# Activate virtual environment:
# Windows:
venv\Scripts\activate
# Mac/Linux:
# source venv/bin/activate

pip install -r requirements.txt
```

Verify `settings.py` is configured correctly with your `.env` variables (Database, Spotify Credentials, Kafka, Redis).

 Run migrations and start the server:
```bash
python manage.py migrate
python manage.py runserver
```

#### 3. Frontend Setup
Navigate to the client directory.

```bash
cd ../client
npm install
npm run dev
```

Visit `http://localhost:3000` to view the application.

---

##  License
This project is licensed under the MIT License.
