interface CategorySelectorProps {
  onCategorySelect: (category: string) => void
}

import { useRouter } from 'next/navigation'

export default function CategorySelector({ onCategorySelect }: CategorySelectorProps) {
  const router = useRouter()

  const handleBrowseAll = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    router.push('/categories')
  }
  const categories = [
    {
      id: 'electronics',
      name: 'Electronics',
      icon: '📱',
      description: 'Phones, laptops, tablets, and gadgets',
      gradient: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-monitor-card/50',
      borderColor: 'border-blue-500/30',
      hoverColor: 'hover:bg-monitor-card/70'
    },
    {
      id: 'home',
      name: 'Home & Kitchen',
      icon: '🏠',
      description: 'Appliances, furniture, and home essentials',
      gradient: 'from-green-500 to-emerald-500',
      bgColor: 'bg-monitor-card/50',
      borderColor: 'border-green-500/30',
      hoverColor: 'hover:bg-monitor-card/70'
    },
    {
      id: 'fashion',
      name: 'Fashion',
      icon: '👕',
      description: 'Clothing, shoes, and accessories',
      gradient: 'from-purple-500 to-pink-500',
      bgColor: 'bg-monitor-card/50',
      borderColor: 'border-purple-500/30',
      hoverColor: 'hover:bg-monitor-card/70'
    },
    {
      id: 'sports',
      name: 'Sports & Fitness',
      icon: '⚽',
      description: 'Equipment, apparel, and fitness gear',
      gradient: 'from-orange-500 to-red-500',
      bgColor: 'bg-monitor-card/50',
      borderColor: 'border-orange-500/30',
      hoverColor: 'hover:bg-monitor-card/70'
    },
    {
      id: 'books',
      name: 'Books & Media',
      icon: '📚',
      description: 'Books, movies, music, and games',
      gradient: 'from-indigo-500 to-purple-500',
      bgColor: 'bg-monitor-card/50',
      borderColor: 'border-indigo-500/30',
      hoverColor: 'hover:bg-monitor-card/70'
    },
    {
      id: 'automotive',
      name: 'Automotive',
      icon: '🚗',
      description: 'Car accessories and automotive parts',
      gradient: 'from-gray-500 to-slate-500',
      bgColor: 'bg-monitor-card/50',
      borderColor: 'border-gray-500/30',
      hoverColor: 'hover:bg-monitor-card/70'
    }
  ]

  return (
    <div className="py-16 bg-monitor-bg border-t border-monitor-border">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-monitor-text mb-4">
            Or browse by category
          </h2>
          <p className="text-lg text-monitor-muted max-w-2xl mx-auto">
            Choose a category to get started with personalized recommendations tailored for the Indian market
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
          {categories.map((category, index) => (
            <button
              key={category.id}
              onClick={() => onCategorySelect(category.id)}
              className={`group relative ${category.bgColor} ${category.borderColor} border-2 rounded-2xl p-6 text-left transition-all duration-300 shadow-monitor-card hover:shadow-monitor-glow hover:scale-105 active:scale-95 overflow-hidden backdrop-blur-sm`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Background gradient on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              <div className="relative z-10">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-200">
                    {category.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-monitor-text mb-2 group-hover:text-primary-400 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-monitor-muted text-sm leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                </div>
                
                {/* Arrow indicator */}
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xs text-monitor-muted font-medium">Explore Category</span>
                  <div className="w-6 h-6 rounded-full bg-monitor-card shadow-monitor-card flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-all duration-200 border border-monitor-border">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 animate-fade-in">
          <p className="text-monitor-muted text-sm mb-4">
            Can't find what you're looking for?
          </p>
          <button 
            onClick={handleBrowseAll}
            className="bg-monitor-card hover:bg-monitor-card/70 text-monitor-text border border-monitor-border px-6 py-3 rounded-xl transition-all duration-200 hover:scale-105"
          >
            Browse All Categories
          </button>
        </div>
      </div>
    </div>
  )
}