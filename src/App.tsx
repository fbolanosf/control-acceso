import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { QrCode, LayoutDashboard, Settings2 } from 'lucide-react';

import ScannerView from './views/ScannerView';
import DashboardView from './views/DashboardView';
import LandingView from './views/LandingView';
import SettingsView from './views/SettingsView';

function App() {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">

      {/* Navbar Superior Claro Pastel (Solo visible en dashboards o herramientas) */}
      {!isLanding && (
        <header className="bg-white/80 backdrop-blur-md border-b border-indigo-100 sticky top-0 z-50 shadow-sm">
          <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="OKUNE Consulting"
                className="h-8 object-contain"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.style.display = 'none';
                }}
              />
            </Link>

            <div className="flex gap-1 bg-slate-50 p-1 rounded-lg border border-slate-200">
              <Link to="/settings" className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${location.pathname === '/settings' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>
                <Settings2 className="w-4 h-4" />
                <span>Configurar</span>
              </Link>
              <Link to="/scanner" className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${location.pathname === '/scanner' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>
                <QrCode className="w-4 h-4" />
                <span className="hidden sm:inline">Escanear</span>
              </Link>
              <Link to="/dashboard" className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${location.pathname === '/dashboard' ? 'bg-white text-brand-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>
                <LayoutDashboard className="w-4 h-4" />
                <span>Dashboard</span>
              </Link>
            </div>
          </div>
        </header>
      )}

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative w-full h-full overflow-x-hidden">
        <Routes>
          <Route path="/" element={<LandingView />} />
          <Route path="/scanner" element={<ScannerView />} />
          <Route path="/dashboard" element={<DashboardView />} />
          <Route path="/settings" element={<SettingsView />} />
        </Routes>
      </main>

    </div>
  );
}

export default App;
