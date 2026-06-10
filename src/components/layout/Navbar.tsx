import { Menu, Home, BookOpen, Image, Info, Mail } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">D</span>
            </div>
            <span className="text-white text-xl font-bold tracking-wider">大葉多媒體</span>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="https://www.dyu.edu.tw/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
              <Home size={18} />
              <span>首頁</span>
            </a>
            <a href="https://dyuerstv.blogspot.com/search/label/936%E5%A4%A7%E8%91%89%20%E5%A4%9A%E5%AA%92%E9%AB%94%E5%AD%B8%E7%A8%8B" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-indigo-400 font-medium">
              <BookOpen size={18} />
              <span>最新新聞</span>
            </a>
            <a href="https://mdc.dyu.edu.tw/rwd/work_3d.html" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
              <Image size={18} />
              <span>作品集</span>
            </a>
            <a href="https://mdc.dyu.edu.tw/rwd/index.html" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
              <Info size={18} />
              <span>關於系所</span>
            </a>
          </nav>
          <div className="hidden md:flex">
            <a href="https://www.dyu.edu.tw/comments.html" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-full transition-colors text-sm font-medium">
              <Mail size={16} />
              <span>聯絡我們</span>
            </a>
          </div>
          <div className="md:hidden flex items-center">
            <button className="text-gray-300 hover:text-white p-2">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
