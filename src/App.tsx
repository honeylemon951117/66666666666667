import { useEffect } from 'react';
import { useStore } from './store/useStore';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

function App() {
  const { isLoggedIn, addReadingTime } = useStore();

  // Global timer for reading time
  useEffect(() => {
    let interval: number;
    if (isLoggedIn) {
      interval = setInterval(() => {
        addReadingTime(1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isLoggedIn, addReadingTime]);

  if (!isLoggedIn) {
    return <Login />;
  }

  return <Dashboard />;
}

export default App;
