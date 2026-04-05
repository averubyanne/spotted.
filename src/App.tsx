import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Screen, Restaurant } from './types';
import { SplashScreen } from './components/SplashScreen';
import { LoginScreen } from './components/LoginScreen';
import { HomeScreen } from './components/HomeScreen';
import { MapsScreen } from './components/MapsScreen';
import { ActivityScreen } from './components/ActivityScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { SplitBillScreen } from './components/SplitBillScreen';
import { RestaurantDetail } from './components/RestaurantDetail';
import { RestaurantListScreen } from './components/RestaurantListScreen';
import { BottomNav } from './components/BottomNav';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [previousScreen, setPreviousScreen] = useState<Screen>('home');
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);

  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => {
        setCurrentScreen('login');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  const navigateTo = (screen: Screen) => {
    setPreviousScreen(currentScreen);
    setCurrentScreen(screen);
  };

  const handleRestaurantClick = (restaurant: Restaurant) => {
    setSelectedRestaurant(restaurant);
    setPreviousScreen(currentScreen);
    setCurrentScreen('restaurant-detail');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen />;
      case 'login':
        return <LoginScreen onLogin={() => navigateTo('home')} />;
      case 'home':
        return (
          <HomeScreen 
            onRestaurantClick={handleRestaurantClick} 
            onSplitBillClick={() => navigateTo('split-bill')}
            onSeeAllClick={() => navigateTo('restaurant-list')}
            onNotificationClick={() => navigateTo('activity')}
          />
        );
      case 'restaurant-list':
        return (
          <RestaurantListScreen 
            onBack={() => setCurrentScreen(previousScreen)} 
            onRestaurantClick={handleRestaurantClick}
          />
        );
      case 'maps':
        return <MapsScreen onRestaurantClick={handleRestaurantClick} />;
      case 'activity':
        return (
          <ActivityScreen 
            onNavigate={navigateTo} 
            onRestaurantClick={handleRestaurantClick} 
          />
        );
      case 'profile':
        return <ProfileScreen onNavigate={navigateTo} />;
      case 'split-bill':
        return <SplitBillScreen onBack={() => setCurrentScreen(previousScreen)} />;
      case 'restaurant-detail':
        return selectedRestaurant ? (
          <RestaurantDetail 
            restaurant={selectedRestaurant} 
            onBack={() => setCurrentScreen(previousScreen)} 
          />
        ) : null;
      default:
        return (
          <HomeScreen 
            onRestaurantClick={handleRestaurantClick} 
            onSplitBillClick={() => setCurrentScreen('split-bill')} 
            onSeeAllClick={() => setCurrentScreen('restaurant-list')} 
            onNotificationClick={() => setCurrentScreen('activity')}
          />
        );
    }
  };

  return (
    <div className="relative max-w-md mx-auto h-screen bg-brand-dark overflow-hidden shadow-2xl">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="h-full"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>

      {['home', 'maps', 'activity', 'profile'].includes(currentScreen) && (
        <BottomNav currentScreen={currentScreen} onNavigate={navigateTo} />
      )}
    </div>
  );
}
