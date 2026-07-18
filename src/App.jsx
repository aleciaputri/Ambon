import { useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import InteractiveMap from './pages/InteractiveMap';
import ChangeDetection from './pages/ChangeDetection';
import Statistics from './pages/Statistics';
import About from './pages/About';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mapViewport, setMapViewport] = useState(null);
  const navigate = useNavigate();

  const toggleSidebar = () => setSidebarOpen(prev => !prev);
  const closeSidebar = () => setSidebarOpen(false);

  const handleSearch = (query) => {
    const q = query.toLowerCase().replace(/\s+/g, '');
    const locations = {
      baguala: { center: [-3.630, 128.232], zoom: 13 },
      leitimur: { center: [-3.712, 128.269], zoom: 13 },
      leitimurselatan: { center: [-3.712, 128.269], zoom: 13 },
      nusaniwe: { center: [-3.745, 128.130], zoom: 13 },
      sirimau: { center: [-3.687, 128.200], zoom: 13 },
      telukambon: { center: [-3.657, 128.083], zoom: 13 },
      ambon: { center: [-3.6954, 128.1814], zoom: 12 }
    };

    let found = null;
    for (const key in locations) {
      if (q.includes(key)) {
        found = locations[key];
        break;
      }
    }

    if (found) {
      setMapViewport(found);
      navigate('/map');
    } else {
      alert(`Location "${query}" not found in Ambon City. Try searching for: Sirimau, Nusaniwe, Baguala, Teluk Ambon, or Leitimur Selatan.`);
    }
  };

  return (
    <ThemeProvider>
      <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 lg:pl-[260px]">
          {/* Navbar */}
          <Navbar onToggleSidebar={toggleSidebar} onSearch={handleSearch} />

          {/* Page Content */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/map" element={<InteractiveMap viewport={mapViewport} clearViewport={() => setMapViewport(null)} />} />
              <Route path="/change-detection" element={<ChangeDetection />} />
              <Route path="/statistics" element={<Statistics />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
}
