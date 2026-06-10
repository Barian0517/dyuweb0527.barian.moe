import { motion } from 'motion/react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black py-12 border-t border-white/10 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold text-white mb-4 tracking-wider">大葉大學多媒體數位內容學士學位學程</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            培育具備原創力、企劃力與技術力之前瞻數位轉型人才。致力於遊戲開發、2D/3D動畫、數位模型製作及互動藝術的創新教學。
          </p>
          
          <div className="flex gap-6 justify-center mb-10">
            <a href="https://www.facebook.com/DYU.edu/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-indigo-400 transition-colors">Facebook</a>
            <a href="https://www.instagram.com/dyudaye" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-indigo-400 transition-colors">Instagram</a>
            <a href="https://www.youtube.com/@dyuerstv" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-indigo-400 transition-colors">YouTube</a>
          </div>
        </motion.div>

        <div className="w-full border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {currentYear} 大葉大學多媒體學程 版權所有.</p>
          <p className="mt-4 md:mt-0 flex items-center gap-1">
            <a 
              href="https://barian.moe" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
            >
              幽影櫻
            </a>
            製作
          </p>
        </div>
      </div>
    </footer>
  );
}
