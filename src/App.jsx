import { RouterProvider } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useCallback, useEffect, useState } from 'react';
import { router } from './app/router';
import LaunchScreen from './components/launch/LaunchScreen';
import { getLaunchMode } from './components/launch/launchState.js';

function readDonorSession() {
  try { return localStorage.getItem('currentDonor'); } catch { return null; }
}

function App() {
  const [launch, setLaunch] = useState(() => getLaunchMode(window.location.pathname, readDonorSession()));
  const finishLaunch = useCallback(() => setLaunch(null), []);
  useEffect(() => {
    let previous = router.state.location.pathname;
    return router.subscribe(({ location }) => {
      if (location.pathname !== previous) {
        previous = location.pathname;
        if (previous === '/') setLaunch(getLaunchMode('/', readDonorSession(), false));
        else setLaunch(null);
      }
    });
  }, []);

  if (launch) return <LaunchScreen mode={launch} onFinish={finishLaunch} onAuth={(path) => {
    router.navigate(path);
    setLaunch(null);
  }} />;

  return <>
    <RouterProvider router={router} />
    <Toaster position="top-right" toastOptions={{
      duration: 4000,
      style: { background: '#363636', color: '#fff' },
      success: { duration: 3000, theme: { primary: '#10B981', secondary: 'black' } },
    }} />
  </>;
}

export default App;
