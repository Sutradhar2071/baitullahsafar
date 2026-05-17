import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Layouts
import MainLayout from './components/layout/MainLayout';
import AdminLayout from './pages/AdminLayout';

// Public Pages
import Home from './pages/Home';
import PackageListPage from './pages/PackageListPage';
import PackageDetailPage from './pages/PackageDetailPage';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import Contact from './pages/Contact';

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminList from './pages/admin/AdminList';
import AdminForm from './pages/admin/AdminForm';
import AdminContacts from './pages/admin/AdminContacts';
import AdminBlogList from './pages/admin/AdminBlogList';
import AdminBlogForm from './pages/admin/AdminBlogForm';

// Field definitions for reusable form
const hajjFields = [
  { name: 'title', label: 'Package Title', required: true, placeholder: 'e.g. Economy Hajj Package 2025' },
  { name: 'price', label: 'Price (BDT)', type: 'number', required: true, placeholder: '180000' },
  { name: 'duration', label: 'Duration', required: true, placeholder: 'e.g. 40 Days' },
  { name: 'category', label: 'Category', type: 'select', options: [
    { value: 'economy', label: 'Economy' }, { value: 'standard', label: 'Standard' },
    { value: 'vip', label: 'VIP' }, { value: '5star', label: '5 Star' },
    { value: 'shifting', label: 'Shifting' }, { value: 'non-shifting', label: 'Non-Shifting' },
  ]},
  { name: 'description', label: 'Description', type: 'textarea', required: true },
  { name: 'includes', label: 'Includes', type: 'array', placeholder: 'e.g. Visa included' },
  { name: 'excludes', label: 'Excludes', type: 'array', placeholder: 'e.g. Personal expenses' },
  { name: 'isActive', label: 'Active (visible on website)', type: 'checkbox', default: true },
  { name: 'isFeatured', label: 'Featured on homepage', type: 'checkbox', default: false },
];

const umrahFields = [
  { name: 'title', label: 'Package Title', required: true, placeholder: 'e.g. Standard Umrah Package' },
  { name: 'price', label: 'Price (BDT)', type: 'number', required: true },
  { name: 'duration', label: 'Duration', required: true, placeholder: 'e.g. 14 Days' },
  { name: 'category', label: 'Category', type: 'select', options: [
    { value: 'economy', label: 'Economy' }, { value: 'standard', label: 'Standard' },
    { value: 'vip', label: 'VIP' }, { value: 'ramadan', label: 'Ramadan Special' },
    { value: 'combo', label: 'Combo' },
  ]},
  { name: 'description', label: 'Description', type: 'textarea', required: true },
  { name: 'includes', label: 'Includes', type: 'array', placeholder: 'e.g. Hotel accommodation' },
  { name: 'excludes', label: 'Excludes', type: 'array', placeholder: 'e.g. Flight tickets' },
  { name: 'isActive', label: 'Active (visible on website)', type: 'checkbox', default: true },
  { name: 'isFeatured', label: 'Featured on homepage', type: 'checkbox', default: false },
];

const visaFields = [
  { name: 'title', label: 'Visa Package Title', required: true, placeholder: 'e.g. China Tourist Visa' },
  { name: 'price', label: 'Price (BDT)', type: 'number', required: true },
  { name: 'processingTime', label: 'Processing Time', required: true, placeholder: 'e.g. 5-7 Working Days' },
  { name: 'validity', label: 'Visa Validity', placeholder: 'e.g. 30 Days' },
  { name: 'visaType', label: 'Visa Type', type: 'select', options: [
    { value: 'tourist', label: 'Tourist' }, { value: 'business', label: 'Business' },
    { value: 'student', label: 'Student' }, { value: 'transit', label: 'Transit' },
    { value: 'work', label: 'Work' },
  ]},
  { name: 'description', label: 'Description', type: 'textarea', required: true },
  { name: 'requirements', label: 'Requirements', type: 'array', placeholder: 'e.g. Valid passport (6 months)' },
  { name: 'isActive', label: 'Active (visible on website)', type: 'checkbox', default: true },
  { name: 'isFeatured', label: 'Featured on homepage', type: 'checkbox', default: false },
];

const ticketFields = [
  { name: 'title', label: 'Ticket Title', required: true, placeholder: 'e.g. Dhaka to Jeddah - Biman Bangladesh' },
  { name: 'price', label: 'Starting Price (BDT)', type: 'number', required: true },
  { name: 'route', label: 'Route', required: true, placeholder: 'e.g. Dhaka - Jeddah' },
  { name: 'airline', label: 'Airline', required: true, placeholder: 'e.g. Biman Bangladesh Airlines' },
  { name: 'classType', label: 'Class', type: 'select', options: [
    { value: 'economy', label: 'Economy' }, { value: 'business', label: 'Business' },
    { value: 'first', label: 'First Class' },
  ]},
  { name: 'description', label: 'Description', type: 'textarea', required: true },
  { name: 'isActive', label: 'Active (visible on website)', type: 'checkbox', default: true },
  { name: 'isFeatured', label: 'Featured on homepage', type: 'checkbox', default: false },
];

function App() {
  return (
    <>
      <Toaster position="top-right" toastOptions={{ duration: 3500, style: { fontFamily: 'var(--font-body)', fontSize: '0.9rem' } }} />
      <Routes>
        {/* ── PUBLIC ROUTES ── */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />

          {/* Hajj */}
          <Route path="/hajj-package" element={<PackageListPage title="Hajj Packages" subtitle="Complete Hajj packages from Bangladesh" apiPath="hajj" baseUrl="hajj-package" icon="🕋" />} />
          <Route path="/hajj-package/:slug" element={<PackageDetailPage apiPath="hajj" backUrl="hajj-package" backLabel="Hajj Packages" />} />

          {/* Umrah */}
          <Route path="/umrah-package" element={<PackageListPage title="Umrah Packages" subtitle="Affordable Umrah packages year-round" apiPath="umrah" baseUrl="umrah-package" icon="🌙" />} />
          <Route path="/umrah-package/:slug" element={<PackageDetailPage apiPath="umrah" backUrl="umrah-package" backLabel="Umrah Packages" />} />

          {/* China Visa */}
          <Route path="/china-visa" element={<PackageListPage title="China Visa" subtitle="Fast & reliable China visa processing" apiPath="china-visa" baseUrl="china-visa" icon="🇨🇳" />} />
          <Route path="/china-visa/:slug" element={<PackageDetailPage apiPath="china-visa" backUrl="china-visa" backLabel="China Visa" />} />

          {/* Air Ticket */}
          <Route path="/air-ticket" element={<PackageListPage title="Air Tickets" subtitle="Best airfares on all major airlines" apiPath="air-ticket" baseUrl="air-ticket" icon="✈️" />} />
          <Route path="/air-ticket/:slug" element={<PackageDetailPage apiPath="air-ticket" backUrl="air-ticket" backLabel="Air Tickets" />} />

          {/* Blog */}
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />

          {/* Contact */}
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* ── ADMIN LOGIN ── */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* ── ADMIN ROUTES ── */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />

          {/* Hajj */}
          <Route path="hajj" element={<AdminList title="Hajj Packages" apiPath="hajj" addPath="/admin/hajj/new" editPath="/admin/hajj" />} />
          <Route path="hajj/new" element={<AdminForm title="Hajj Package" apiPath="hajj" backPath="/admin/hajj" fields={hajjFields} />} />
          <Route path="hajj/:id" element={<AdminForm title="Hajj Package" apiPath="hajj" backPath="/admin/hajj" fields={hajjFields} />} />

          {/* Umrah */}
          <Route path="umrah" element={<AdminList title="Umrah Packages" apiPath="umrah" addPath="/admin/umrah/new" editPath="/admin/umrah" />} />
          <Route path="umrah/new" element={<AdminForm title="Umrah Package" apiPath="umrah" backPath="/admin/umrah" fields={umrahFields} />} />
          <Route path="umrah/:id" element={<AdminForm title="Umrah Package" apiPath="umrah" backPath="/admin/umrah" fields={umrahFields} />} />

          {/* China Visa */}
          <Route path="china-visa" element={<AdminList title="China Visa" apiPath="china-visa" addPath="/admin/china-visa/new" editPath="/admin/china-visa" />} />
          <Route path="china-visa/new" element={<AdminForm title="China Visa" apiPath="china-visa" backPath="/admin/china-visa" fields={visaFields} />} />
          <Route path="china-visa/:id" element={<AdminForm title="China Visa" apiPath="china-visa" backPath="/admin/china-visa" fields={visaFields} />} />

          {/* Air Ticket */}
          <Route path="air-ticket" element={<AdminList title="Air Tickets" apiPath="air-ticket" addPath="/admin/air-ticket/new" editPath="/admin/air-ticket" />} />
          <Route path="air-ticket/new" element={<AdminForm title="Air Ticket" apiPath="air-ticket" backPath="/admin/air-ticket" fields={ticketFields} />} />
          <Route path="air-ticket/:id" element={<AdminForm title="Air Ticket" apiPath="air-ticket" backPath="/admin/air-ticket" fields={ticketFields} />} />

          {/* Blog */}
          <Route path="blog" element={<AdminBlogList />} />
          <Route path="blog/new" element={<AdminBlogForm />} />
          <Route path="blog/:id" element={<AdminBlogForm />} />

          {/* Contacts */}
          <Route path="contacts" element={<AdminContacts />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
