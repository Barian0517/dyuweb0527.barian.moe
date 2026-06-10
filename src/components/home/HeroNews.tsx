import { motion } from 'motion/react';
import { ArrowRight, Calendar, Tag } from 'lucide-react';
import { newsArticles } from '../../data/news';

export default function HeroNews() {
  const featuredArticle = newsArticles.find(article => article.featured) || newsArticles[0];

  return (
    <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative rounded-3xl overflow-hidden group min-h-[60vh] flex flex-col justify-end p-8 md:p-12 shadow-2xl"
      >
        <div className="absolute inset-0">
          <img 
            src={featuredArticle.imageUrl} 
            alt={featuredArticle.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex items-center gap-4 mb-4"
          >
            <span className="flex items-center gap-1.5 bg-indigo-600 text-white px-3 py-1 text-xs font-semibold rounded-full uppercase tracking-wider backdrop-blur-sm">
              <Tag size={12} />
              {featuredArticle.category}
            </span>
            <span className="flex items-center gap-1.5 text-gray-300 text-sm">
              <Calendar size={14} />
              {featuredArticle.date}
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight tracking-tight"
          >
            {featuredArticle.title}
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-lg text-gray-300 mb-8 max-w-2xl leading-relaxed"
          >
            {featuredArticle.excerpt}
          </motion.p>
          
          <motion.a 
            href={featuredArticle.link || "#"}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white text-gray-900 hover:bg-gray-100 px-6 py-3 rounded-full font-bold transition-all hover:gap-4 shadow-lg"
          >
            閱讀全文
            <ArrowRight size={18} />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
