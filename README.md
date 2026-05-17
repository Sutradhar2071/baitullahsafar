# 🕋 BaitullahSafar — Full Stack MERN Travel Agency Website

A complete, production-ready **MERN Stack** Travel Agency website for Hajj, Umrah, China Visa, Air Ticket, Blog and Contact Us services.

---

## 📁 Project Structure

```
BaitullahSafar/
├── client/                  # React (Vite) Frontend
│   └── src/
│       ├── components/
│       │   ├── layout/      # Navbar, Footer, MainLayout
│       │   ├── common/      # PackageCard, ProtectedRoute
│       │   └── admin/       # AdminSidebar
│       ├── context/         # AuthContext (JWT)
│       ├── pages/           # Home, Blog, Contact, etc.
│       │   └── admin/       # Admin Dashboard, Forms, Lists
│       └── utils/           # Axios API instance
└── server/                  # Express.js Backend
    ├── config/              # MongoDB, Cloudinary
    ├── controllers/         # Auth, CRUD, Blog, Contact
    ├── middleware/          # JWT Auth, Admin Check
    ├── models/              # Mongoose Models
    ├── routes/              # All API Routes
    └── utils/               # Slugify helper
```

---

## 🚀 Setup Instructions

### Step 1 — Clone & Install Dependencies

```bash
# From the BaitullahSafar/ root folder
npm install
npm run install-all
```

### Step 2 — Setup Server Environment

```bash
cd server
cp .env.example .env
```

Edit `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/baitullahsafar?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=30d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
NODE_ENV=development
```

### Step 3 — Setup Client Environment

```bash
cd client
cp .env.example .env
```

`client/.env` is already set to:
```env
VITE_API_URL=http://localhost:5000/api
```

### Step 4 — Create First Admin (Run Once)

After starting the server, hit this endpoint **once** to create the superadmin:

```
POST http://localhost:5000/api/auth/seed
```

Default credentials:
- **Email:** `admin@baitullahsafar.com`
- **Password:** `admin123456`

> ⚠️ Change your password immediately after first login!

### Step 5 — Run the Application

```bash
# From root BaitullahSafar/ folder
npm run dev
```

This starts both:
- **Frontend** → http://localhost:5173
- **Backend API** → http://localhost:5000

---

## 🌐 Pages & Routes

### Public Website
| Route | Page |
|-------|------|
| `/` | Home (Hero, Services, Packages) |
| `/hajj-package` | All Hajj Packages |
| `/hajj-package/:slug` | Hajj Package Detail |
| `/umrah-package` | All Umrah Packages |
| `/umrah-package/:slug` | Umrah Package Detail |
| `/china-visa` | China Visa Packages |
| `/china-visa/:slug` | China Visa Detail |
| `/air-ticket` | Air Tickets |
| `/air-ticket/:slug` | Air Ticket Detail |
| `/blog` | Blog List |
| `/blog/:slug` | Blog Post Detail |
| `/contact` | Contact Form |

### Admin Panel
| Route | Page |
|-------|------|
| `/admin/login` | Admin Login |
| `/admin/dashboard` | Dashboard with stats |
| `/admin/hajj` | Manage Hajj Packages |
| `/admin/umrah` | Manage Umrah Packages |
| `/admin/china-visa` | Manage China Visa |
| `/admin/air-ticket` | Manage Air Tickets |
| `/admin/blog` | Manage Blog Posts |
| `/admin/contacts` | View Customer Inquiries |

---

## 🔌 API Endpoints

```
POST   /api/auth/login           Login admin
GET    /api/auth/me              Get current user
POST   /api/auth/seed            Create first admin (once only)

GET    /api/hajj                 Get active hajj packages (public)
GET    /api/hajj/all             Get all hajj packages (admin)
GET    /api/hajj/:slug           Get one package by slug (public)
POST   /api/hajj                 Create package (admin, multipart)
PUT    /api/hajj/:id             Update package (admin, multipart)
DELETE /api/hajj/:id             Delete package (admin)

# Same pattern for: /api/umrah, /api/china-visa, /api/air-ticket

GET    /api/blog                 Get published blogs (public)
GET    /api/blog/all             Get all blogs (admin)
GET    /api/blog/:slug           Get one blog + increment views (public)
POST   /api/blog                 Create blog (admin, multipart)
PUT    /api/blog/:id             Update blog (admin, multipart)
DELETE /api/blog/:id             Delete blog (admin)

POST   /api/contact              Submit contact form (public)
GET    /api/contact              Get all inquiries (admin)
PUT    /api/contact/:id          Update status (admin)
DELETE /api/contact/:id          Delete inquiry (admin)
```

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite, React Router v6 |
| Styling | Pure CSS with CSS Variables |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas (Mongoose) |
| Auth | JWT (jsonwebtoken + bcryptjs) |
| Image Upload | Cloudinary + Multer |
| HTTP Client | Axios |
| Notifications | react-hot-toast |
| Icons | react-icons |

---

## 📦 External Services Needed

1. **MongoDB Atlas** — Free tier available at https://cloud.mongodb.com
2. **Cloudinary** — Free tier available at https://cloudinary.com (for image uploads)

---

## 🎨 Design Theme

- **Primary Color:** Deep Islamic Blue `#1a5276`
- **Accent:** Gold `#c9a84c`
- **Font Heading:** Playfair Display (Google Fonts)
- **Font Body:** Cairo (Google Fonts — Arabic-friendly)

---

## 📞 Contact Phone Update

Search and replace `+880 1XXX-XXXXXX` with your actual phone number in:
- `client/src/components/layout/Navbar.jsx`
- `client/src/components/layout/Footer.jsx`
- `client/src/pages/Home.jsx`
- `client/src/pages/PackageDetailPage.jsx`
