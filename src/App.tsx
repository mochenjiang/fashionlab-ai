import { Routes, Route } from 'react-router-dom'
import { StoreProvider } from './store/useStore'
import Navbar from './components/layout/Navbar'
import DashboardLayout from './components/layout/DashboardLayout'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import WorkspacePage from './pages/WorkspacePage'
import ProjectDetailPage from './pages/ProjectDetailPage'
import TemplateGalleryPage from './pages/TemplateGalleryPage'
import PricingPage from './pages/PricingPage'
import SettingsPage from './pages/SettingsPage'

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="p-8">
      <h1 className="font-editorial text-2xl font-semibold text-brand-900">{title}</h1>
      <p className="text-brand-400 mt-2">即将上线</p>
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <Routes>
        {/* Public pages with top navbar */}
        <Route path="/" element={<><Navbar /><LandingPage /></>} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/pricing" element={<><Navbar /><PricingPage /></>} />

        {/* App pages with sidebar */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/workspace" element={<WorkspacePage />} />
          <Route path="/project/:id" element={<ProjectDetailPage />} />
          <Route path="/projects" element={<PlaceholderPage title="项目" />} />
          <Route path="/templates" element={<TemplateGalleryPage />} />
          <Route path="/assets" element={<PlaceholderPage title="素材" />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </StoreProvider>
  )
}
