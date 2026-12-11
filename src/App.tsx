import { Outlet } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { SplashScreen } from './components/layout/SplashScreen';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { CookieNotice } from './components/layout/CookieNotice';
import { GoogleRatingBadge } from './components/layout/GoogleRatingBadge';
import {TopAnnouncementBar} from "./components/layout/TopAnnouncementBar.tsx";
import { Analytics } from '@vercel/analytics/react';


export const App = () => {
    return (
        <div className="min-h-screen flex flex-col bg-white text-black">
            <ScrollToTop />
            <SplashScreen />
            <TopAnnouncementBar />
            <Navbar />

            <main className="flex-1">
                <Outlet />
            </main>

            <Footer />
            <GoogleRatingBadge />
            <CookieNotice />
            <Analytics />
        </div>
    );
};

export default App;