/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroNews from './components/home/HeroNews';
import NewsGrid from './components/home/NewsGrid';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0c] text-gray-100 font-sans selection:bg-indigo-500/30">
      <Navbar />
      <main>
        <HeroNews />
        <NewsGrid />
      </main>
      <Footer />
    </div>
  );
}
