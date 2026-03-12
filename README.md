# AyurFlow: Cloud-Based Practice Management for Ayurvedic Dietitians

AyurFlow is a specialized MERN stack application designed to streamline the workflow of Ayurvedic practitioners, enabling them to manage patient records, craft customized diet plans based on Prakriti, and handle appointments in one unified system.

## 🔴 Problem Statement
Ayurvedic dietitians currently manage patient diet plans, nutrient tracking, and follow-up schedules through **disconnected tools** (Excel, WhatsApp, paper records) that are not designed for Ayurveda-specific dietary principles. There is a significant gap in digital solutions that can map nutritional plans directly to Ayurvedic food classifications and individual **Prakriti (Vata, Pitta, Kapha)** guidelines.

## 🟢 Solution Statement
AyurFlow provides a **unified multi-module web platform** that enables practitioners to:
- Maintain digital **Patient Records** with prakriti-specific data.
- Build **Personalized Diet Plans** mapped to Ayurvedic guidelines.
- Manage **Appointments** with status tracking.
- Gain **Visual Insights** into their practice through an analytics dashboard.
- Ensure **Data Security** and accessibility through a modern cloud-based architecture.

## 🛠️ Technology Used
- **Frontend**: React.js (Vite), Tailwind CSS, Lucide React (Icons), Zustand (State Management), React Router DOM, Axios.
- **Backend**: Node.js, Express.js, JWT (Authentication), Cookie-Parser.
- **Database**: MongoDB (Mongoose ODM).
- **Styling**: Modern dark-mode aesthetics with Glassmorphism effects.

## 📂 Project Structure

### Frontend Structure (`/client`)
```text
client/
├── src/
│   ├── components/       # Reusable UI (Modals, Icons)
│   ├── pages/            # View components (Dashboard, Patients, etc.)
│   ├── store/            # Global state (authStore.js)
│   ├── App.jsx           # Main routing configuration
│   └── main.jsx          # Entry point
├── public/               # Static assets
└── tsconfig.json         # TypeScript/Vite config
```

### Backend Structure (`/server`)
```text
server/
├── models/               # Mongoose Schemas (User, Patient, DietPlan, Appointment)
├── controllers/          # Business logic for each module
├── routes/               # API endpoint definitions
├── middleware/           # Auth protection (authMiddleware.js)
├── index.js              # Server entry point & route registry
└── .env                  # Environment configurations
```

## 🔗 Frontend URL Structure
| Route | Description |
| :--- | :--- |
| `/login` | Dietitian authentication (Login) |
| `/register` | New practitioner sign-up |
| `/dashboard` | Central command center with quick stats |
| `/patients` | Management of patient profiles and Prakriti |
| `/diet-builder` | Tool for creating custom meal plans |
| `/appointments` | Practice calendar and session scheduling |
| `/analytics` | Data visualization of practice growth |

## 🚀 Future Scope
- **Automated Reminders**: Push notifications/Email alerts for patient appointments.
- **Advanced Nutrient Tracking**: Detailed macronutrient/micronutrient charts.
- **AI Prakriti Suggestion**: Machine learning model to suggest Prakriti based on patient input.
- **Integrative App**: Mobile application for patients to view their diet plans on the go.
- **Payment Integration**: Seamless billing for consultations.
