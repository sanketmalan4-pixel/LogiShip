
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import ShippingCalculator from './components/ShippingCalculator';
import TrackingSection from './components/TrackingSection';
import Footer from './components/Footer';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [showAuth, setShowAuth] = useState<{ show: boolean; mode: 'login' | 'signup' }>({ show: false, mode: 'login' });

  const handleRatesCalculated = useCallback((rates: any[]) => {
    console.log('Rates calculated:', rates);
  }, []);

  const handleShipNow = useCallback((courier: string) => {
    if (!user) {
      setShowAuth({ show: true, mode: 'login' });
    } else {
      console.log('Ship now with:', courier);
    }
  }, [user]);

  const handleTrackingUpdate = useCallback((status: string, id: string) => {
    console.log(`Tracking shipment ${id}: ${status}`);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAuthSuccess = (userData: { name: string; email: string }) => {
    setUser(userData);
    setShowAuth({ show: false, mode: 'login' });
  };

  const handleLogout = () => {
    setUser(null);
  };

  // If user is logged in, show the Dashboard instead of the landing page
  if (user) {
    return <Dashboard user={user} onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        onCalcClick={() => scrollToSection('calculator')} 
        onTrackClick={() => scrollToSection('tracking')}
        onLoginClick={() => setShowAuth({ show: true, mode: 'login' })}
        onSignUpClick={() => setShowAuth({ show: true, mode: 'signup' })}
        user={user}
        onLogout={handleLogout}
      />
      <main className="flex-grow">
        <Hero onStartClick={() => scrollToSection('calculator')} />
        
        <section id="tracking" className="py-16 bg-indigo-50 scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <TrackingSection onTrackUpdate={handleTrackingUpdate} />
          </div>
        </section>

        <section id="calculator" className="py-16 bg-white scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                Estimate Your Shipping Costs
              </h2>
              <p className="mt-4 text-xl text-gray-500">
                Get real-time rates from top courier partners in India.
              </p>
            </div>
            <ShippingCalculator 
              onResults={handleRatesCalculated} 
              onShipNow={handleShipNow}
            />
          </div>
        </section>
        
        <Features />
      </main>
      <Footer />

      {showAuth.show && (
        <Auth 
          initialMode={showAuth.mode}
          onClose={() => setShowAuth({ show: false, mode: 'login' })}
          onAuthSuccess={handleAuthSuccess}
        />
      )}
    </div>
  );
};

export default App;
