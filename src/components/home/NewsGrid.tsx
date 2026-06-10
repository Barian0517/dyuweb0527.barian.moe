import { motion } from 'motion/react';
import { Calendar, ArrowUpRight } from 'lucide-react';
import { newsArticles } from '../../data/news';

export default function NewsGrid() {
  const articles = newsArticles.filter(article => !article.featured);

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="flex items-end justify-between mb-10">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">最新消息</h2>
          <p className="text-gray-400">探索大葉大學多媒體學程的最新動態與成果</p>
        </div>
        <a href="https://dyuerstv.blogspot.com/search/label/936%E5%A4%A7%E8%91%89%20%E5%A4%9A%E5%AA%92%E9%AB%94%E5%AD%B8%E7%A8%8B" target="_blank" rel="noopener noreferrer" className="hidden sm:flex items-center gap-1 text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
          檢視全部 <ArrowUpRight size={16} />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {articles.map((article, index) => (
          <motion.article 
            key={article.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group flex flex-col sm:flex-row bg-gray-900 rounded-2xl overflow-hidden border border-white/5 hover:border-indigo-500/30 transition-all shadow-lg hover:shadow-indigo-500/10"
          >
            <div className="sm:w-2/5 h-64 sm:h-auto relative overflow-hidden">
              <img 
                src={article.imageUrl} 
                alt={article.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 bg-gray-900/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-indigo-300">
                {article.category}
              </div>
            </div>
            
            <div className="sm:w-3/5 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                  <Calendar size={14} />
                  {article.date}
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors line-clamp-2">
                  <a href={article.link || "#"} target="_blank" rel="noopener noreferrer" className="focus:outline-none">
                    <span className="absolute inset-0" aria-hidden="true" />
                    {article.title}
                  </a>
                </h3>
                <p className="text-gray-400 text-sm line-clamp-3 leading-relaxed mb-4">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-auto flex items-center text-indigo-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                閱讀更多 <ArrowUpRight size={16} className="ml-1" />
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      
      <div className="mt-10 sm:hidden">
        <a href="https://dyuerstv.blogspot.com/search/label/936%E5%A4%A7%E8%91%89%20%E5%A4%9A%E5%AA%92%E9%AB%94%E5%AD%B8%E7%A8%8B" target="_blank" rel="noopener noreferrer" className="flex justify-center items-center gap-1 w-full bg-gray-900 border border-white/10 hover:bg-gray-800 text-white px-4 py-3 rounded-xl transition-colors">
          檢視全部新聞
        </a>
      </div>
    </section>
  );
}
