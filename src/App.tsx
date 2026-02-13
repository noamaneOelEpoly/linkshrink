import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Dashboard from './components/Dashboard';
import Stats from './components/Stats';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

export default function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Navbar />
      <Hero onLinkCreated={() => setRefreshTrigger((p) => p + 1)} />
      <Features />
      <Dashboard refreshTrigger={refreshTrigger} />
      <Stats />
      <Pricing />
      <Footer />
    </div>
  );
}
