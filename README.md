# Smart-Buy AI 🛒🤖

An AI-powered product advisor designed for the Indian market that helps users make confident purchasing decisions through intelligent recommendations and transparent comparisons with pricing in Indian Rupees (₹).

## 🇮🇳 **Indian Market Focus**

### **Localized Features:**
- **Indian Rupee (₹) Pricing** - All prices displayed in INR with proper formatting
- **Indian Brands** - Includes popular Indian brands across categories
- **Local Context** - Budget ranges and examples tailored for Indian consumers
- **Regional Preferences** - Brand selections include both international and domestic options

### **Budget Ranges (INR):**
- **Under ₹8,000** - Budget-friendly options
- **₹8,000 - ₹40,000** - Mid-range products
- **₹40,000 - ₹80,000** - Premium segment
- **₹80,000 - ₹1,60,000** - High-end products
- **Above ₹1,60,000** - Luxury segment

### **Popular Indian Brands Included:**
- **Electronics**: OnePlus, Xiaomi, Realme, Vivo, Oppo
- **Home Appliances**: Godrej, Voltas, IFB, Haier
- **Fashion**: Allen Solly, Peter England, Van Heusen
- **Sports**: Decathlon, Nivia, Cosco
- **Automotive**: MRF, CEAT, JK Tyre, TVS, Bajaj

## 🌟 Features
### Core Functionality
- **Natural Language Search**: Describe what you need in plain English
- **Transparent Scoring**: Clear explanations for every recommendation
- **Side-by-Side Comparisons**: Detailed product comparison tables
- **Category-Based Browsing**: Organized product categories for easy navigation

### AI Capabilities
- **Preference Analysis**: Understands user requirements and priorities
- **Review Sentiment Analysis**: Processes user reviews for insights
- **Weighted Scoring Algorithm**: Balances price, features, ratings, and reviews
- **Explainable Recommendations**: Clear reasoning behind each suggestion

### User Experience
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Intuitive Interface**: Clean, modern design with smooth animations
- **Progressive Flow**: Guided step-by-step recommendation process
- **Comparison Tools**: Easy product comparison with visual highlights

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd smart-buy-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
smart-buy-ai/
├── app/
│   ├── components/           # React components
│   │   ├── Header.tsx       # Navigation header
│   │   ├── Hero.tsx         # Landing page hero section
│   │   ├── SearchBar.tsx    # Natural language search
│   │   ├── CategorySelector.tsx  # Product categories
│   │   ├── PreferenceForm.tsx    # User preference collection
│   │   ├── RecommendationResults.tsx  # AI recommendations display
│   │   └── ComparisonView.tsx        # Product comparison table
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main application
├── public/                  # Static assets
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── README.md               # Project documentation
```

## 🎯 User Flow

1. **Landing Page**: Users see hero section with search bar and categories
2. **Search/Category Selection**: Users either search naturally or select a category
3. **Preference Collection**: System gathers user preferences (budget, brands, features, usage)
4. **AI Processing**: AI analyzes preferences and generates recommendations
5. **Results Display**: Shows ranked products with AI explanations and scores
6. **Comparison**: Users can compare multiple products side-by-side
7. **Decision Support**: Clear winner recommendation with reasoning

## 🧠 AI Recommendation Logic

### Scoring Algorithm
```
Final Score = (Price Match × 0.30) + (Feature Match × 0.30) + (Rating Score × 0.25) + (Review Sentiment × 0.15)
```

### Key Components
- **Price Match**: How well the product fits the user's budget
- **Feature Match**: Alignment with requested features and specifications  
- **Rating Score**: Overall user ratings and reviews
- **Review Sentiment**: AI analysis of review sentiment and content

### Transparency Features
- Clear explanation for each recommendation
- Visible scoring breakdown
- Pros and cons analysis
- Comparison highlighting best values

## 🎨 Design System

### Colors
- **Primary**: Blue tones for main actions and branding
- **Secondary**: Green tones for positive actions and success states
- **Neutral**: Gray scale for text and backgrounds
- **Semantic**: Green for pros, red for cons, yellow for warnings

### Typography
- **Font**: Inter (clean, modern, highly readable)
- **Hierarchy**: Clear heading levels with appropriate sizing
- **Readability**: Optimized line heights and spacing

### Components
- **Cards**: Rounded corners with subtle shadows
- **Buttons**: Clear hierarchy with hover states
- **Forms**: Clean inputs with validation states
- **Tables**: Responsive comparison layouts

## 🔧 Technology Stack

### Frontend
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Heroicons**: Consistent icon system

### Planned Backend (Future)
- **Python FastAPI**: High-performance API
- **MongoDB**: Flexible product data storage
- **AI Integration**: OpenAI/Gemini for recommendations
- **ML Models**: Scikit-learn for ranking algorithms

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Tablet Support**: Adapted layouts for medium screens  
- **Desktop Enhanced**: Full feature set on large screens
- **Touch Friendly**: Appropriate touch targets and gestures

## 🚀 Future Enhancements

### Phase 2 Features
- **Real-time Price Tracking**: Monitor price changes across retailers
- **User Accounts**: Save preferences and recommendation history
- **Advanced Filters**: More granular search and filtering options
- **Review Integration**: Pull real reviews from multiple sources

### Phase 3 Features  
- **Browser Extension**: Quick recommendations while shopping
- **Mobile App**: Native iOS and Android applications
- **Voice Search**: Voice-activated product search
- **Social Features**: Share recommendations and reviews

### Phase 4 Features
- **Affiliate Integration**: Monetization through affiliate links
- **Price Alerts**: Notifications for price drops
- **Inventory Tracking**: Real-time availability checking
- **Multi-language Support**: International expansion

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Design inspiration from modern e-commerce platforms
- AI recommendation concepts from leading tech companies
- Open source community for excellent tools and libraries

---

**Smart-Buy AI** - Making product decisions simple with the power of artificial intelligence.
