'use client'

import Header from '../components/Header'
import { useRouter } from 'next/navigation'
import { 
  SparklesIcon,
  HeartIcon,
  LightBulbIcon,
  ShieldCheckIcon,
  GlobeAltIcon,
  UsersIcon,
  TrophyIcon,
  RocketLaunchIcon
} from '@heroicons/react/24/outline'

export default function AboutPage() {
  const router = useRouter()

  const handleNavigation = (path: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    router.push(path)
  }
  const values = [
    {
      icon: LightBulbIcon,
      title: 'Innovation',
      description: 'We leverage cutting-edge AI technology to revolutionize how people shop online.',
      gradient: 'from-yellow-400 to-orange-500'
    },
    {
      icon: HeartIcon,
      title: 'User-Centric',
      description: 'Every feature is designed with our users\' needs and preferences at the center.',
      gradient: 'from-pink-400 to-red-500'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Transparency',
      description: 'We provide clear, honest recommendations with detailed explanations.',
      gradient: 'from-green-400 to-emerald-500'
    },
    {
      icon: GlobeAltIcon,
      title: 'Accessibility',
      description: 'Making smart shopping accessible to everyone across India.',
      gradient: 'from-blue-400 to-cyan-500'
    }
  ]

  const stats = [
    { number: '50K+', label: 'Happy Users', icon: UsersIcon },
    { number: '10K+', label: 'Products Analyzed', icon: SparklesIcon },
    { number: '95%', label: 'Accuracy Rate', icon: TrophyIcon },
    { number: '2M+', label: 'Reviews Processed', icon: RocketLaunchIcon }
  ]

  const team = [
    {
      name: 'Karan Kishore',
      role: 'CEO & Co-Founder',
      image: 'https://via.placeholder.com/160x160',
      bio: 'Former Amazon engineer with 8+ years in e-commerce and AI.',
      gradient: 'from-blue-500 to-purple-500'
    },
    {
      name: 'Admin 2',
      role: 'CTO & Co-Founder',
      image: 'https://via.placeholder.com/160x160',
      bio: 'AI researcher from IIT Delhi, specializing in recommendation systems.',
      gradient: 'from-green-500 to-teal-500'
    },
    {
      name: 'Employee',
      role: 'Head of Product',
      image: 'https://via.placeholder.com/160x160',
      bio: 'Product strategist with experience at Flipkart and Paytm.',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      name: 'Employee 2',
      role: 'Head of Design',
      image: 'https://via.placeholder.com/160x160',
      bio: 'UX designer passionate about creating delightful user experiences.',
      gradient: 'from-pink-500 to-purple-500'
    }
  ]

  const milestones = [
    {
      year: '2023',
      title: 'Company Founded',
      description: 'Started with a vision to make online shopping smarter for Indian consumers.'
    },
    {
      year: '2023',
      title: 'AI Engine Launch',
      description: 'Developed our proprietary AI recommendation engine with 90% accuracy.'
    },
    {
      year: '2024',
      title: '10K Users',
      description: 'Reached our first major milestone of 10,000 active users.'
    },
    {
      year: '2024',
      title: 'Series A Funding',
      description: 'Raised ₹50 crores to expand our AI capabilities and market reach.'
    },
    {
      year: '2024',
      title: 'Mobile App Launch',
      description: 'Launched our mobile application for iOS and Android platforms.'
    },
    {
      year: '2025',
      title: 'Pan-India Expansion',
      description: 'Expanding to cover all major Indian cities and regional languages.'
    }
  ]

  return (
    <div className="min-h-screen bg-monitor-bg">
      <Header />
      
      {/* Hero Section */}
      <div className="pt-20 pb-16 bg-gradient-to-br from-monitor-bg via-monitor-surface to-monitor-card text-monitor-text relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl animate-pulse-soft"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-monitor-accent/10 rounded-full blur-3xl animate-pulse-soft"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            <div className="inline-flex items-center px-6 py-3 bg-monitor-card/50 backdrop-blur-sm rounded-full text-primary-400 text-sm font-medium mb-8 border border-monitor-border">
              <HeartIcon className="h-6 w-6 mr-2" />
              Made with ❤️ in India
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-monitor-text via-primary-400 to-monitor-accent bg-clip-text text-transparent">
              About Smart-Buy AI
            </h1>
            <p className="text-xl text-monitor-muted max-w-3xl mx-auto leading-relaxed">
              We're on a mission to revolutionize online shopping in India through the power of artificial intelligence
            </p>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-monitor-text mb-6">
            Our Mission
          </h2>
          <p className="text-xl text-monitor-muted max-w-4xl mx-auto leading-relaxed">
            To empower every Indian consumer with AI-driven insights that make online shopping transparent, 
            efficient, and tailored to their unique needs and budget. We believe everyone deserves to make 
            informed purchasing decisions without the overwhelm of endless options.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-monitor-text">
              The Problem We're Solving
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-monitor-error rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-monitor-muted">
                  <strong className="text-monitor-text">Information Overload:</strong> Thousands of products with conflicting reviews and specifications
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-monitor-error rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-monitor-muted">
                  <strong className="text-monitor-text">Fake Reviews:</strong> Difficulty distinguishing genuine feedback from promotional content
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-monitor-error rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-monitor-muted">
                  <strong className="text-monitor-text">Price Confusion:</strong> Complex pricing across multiple platforms and sellers
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-monitor-error rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-monitor-muted">
                  <strong className="text-monitor-text">Time Consuming:</strong> Hours spent researching and comparing products manually
                </p>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-primary-600 to-monitor-accent rounded-3xl p-8 text-white border border-primary-500/30">
            <h3 className="text-2xl font-bold mb-6">Our Solution</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <SparklesIcon className="w-7 h-7 text-white mt-1 flex-shrink-0" />
                <p>AI-powered analysis of thousands of products in seconds</p>
              </div>
              <div className="flex items-start space-x-3">
                <ShieldCheckIcon className="w-7 h-7 text-white mt-1 flex-shrink-0" />
                <p>Transparent scoring with detailed explanations</p>
              </div>
              <div className="flex items-start space-x-3">
                <GlobeAltIcon className="w-7 h-7 text-white mt-1 flex-shrink-0" />
                <p>Real-time price tracking across multiple platforms</p>
              </div>
              <div className="flex items-start space-x-3">
                <RocketLaunchIcon className="w-7 h-7 text-white mt-1 flex-shrink-0" />
                <p>Personalized recommendations based on your preferences</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-monitor-surface border-t border-monitor-border py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-monitor-text mb-4">
              Our Values
            </h2>
            <p className="text-lg text-monitor-muted max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-monitor-card border border-monitor-border rounded-2xl p-8 shadow-monitor-card hover:shadow-monitor-glow transition-all duration-300 hover:scale-105 animate-slide-up text-center"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${value.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-monitor-glow`}>
                  <value.icon className="w-9 h-9 text-white" />
                </div>
                <h3 className="text-xl font-bold text-monitor-text mb-4">
                  {value.title}
                </h3>
                <p className="text-monitor-muted leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-monitor-text mb-4">
            Our Impact
          </h2>
          <p className="text-lg text-monitor-muted max-w-2xl mx-auto">
            Numbers that reflect our commitment to helping users make better decisions
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-20 h-20 bg-gradient-to-br from-primary-600 to-monitor-accent rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-monitor-glow">
                <stat.icon className="w-11 h-11 text-white" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-monitor-text mb-2">
                {stat.number}
              </div>
              <div className="text-monitor-muted font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-monitor-surface border-t border-monitor-border py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-monitor-text mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-monitor-muted max-w-2xl mx-auto">
              The passionate individuals behind Smart-Buy AI
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-monitor-card border border-monitor-border rounded-2xl p-6 shadow-monitor-card hover:shadow-monitor-glow transition-all duration-300 hover:scale-105 animate-slide-up text-center"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-24 h-24 bg-gradient-to-br ${member.gradient} rounded-full mx-auto mb-4 shadow-monitor-glow overflow-hidden border border-monitor-border`}>
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-monitor-text mb-1">
                  {member.name}
                </h3>
                <p className="text-primary-400 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-monitor-muted text-sm leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-monitor-text mb-4">
            Our Journey
          </h2>
          <p className="text-lg text-monitor-muted max-w-2xl mx-auto">
            Key milestones in our mission to revolutionize online shopping
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary-600 to-monitor-accent rounded-full"></div>
          
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`flex items-center animate-slide-up ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                  <div className="bg-monitor-card border border-monitor-border rounded-2xl p-6 shadow-monitor-card hover:shadow-monitor-glow transition-all duration-300">
                    <div className="text-2xl font-bold text-primary-400 mb-2">
                      {milestone.year}
                    </div>
                    <h3 className="text-xl font-bold text-monitor-text mb-3">
                      {milestone.title}
                    </h3>
                    <p className="text-monitor-muted">
                      {milestone.description}
                    </p>
                  </div>
                </div>
                
                <div className="w-4 h-4 bg-monitor-card border-4 border-primary-500 rounded-full shadow-monitor-glow z-10"></div>
                
                <div className="flex-1"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-primary-600 to-monitor-accent text-white py-16 border-t border-monitor-border">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join Our Mission
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Be part of the revolution that's making online shopping smarter for millions of Indians
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => handleNavigation('/categories')}
              className="bg-white text-primary-600 font-semibold px-8 py-4 rounded-2xl hover:bg-primary-50 transition-all duration-200 shadow-monitor-glow hover:scale-105"
            >
              Start Shopping Smart
            </button>
            <button 
              onClick={() => handleNavigation('/register')}
              className="bg-monitor-card/20 backdrop-blur-sm text-white font-semibold px-8 py-4 rounded-2xl border border-monitor-border hover:bg-monitor-card/30 transition-all duration-200"
            >
              Join Our Team
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}