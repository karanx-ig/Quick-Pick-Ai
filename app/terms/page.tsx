'use client'

import { useRouter } from 'next/navigation'
import Header from '../components/Header'
import { ArrowLeftIcon, DocumentTextIcon } from '@heroicons/react/24/outline'

export default function TermsPage() {
  const router = useRouter()

  const handleNavigation = (path: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    router.push(path)
  }

  return (
    <div className="min-h-screen bg-monitor-bg">
      <Header />
      
      <div className="pt-20 pb-16 bg-gradient-to-br from-monitor-bg via-monitor-surface to-monitor-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => handleNavigation('/')}
            className="flex items-center text-primary-400 hover:text-primary-300 mb-8 px-4 py-2 rounded-lg hover:bg-monitor-card/50 transition-all duration-200 border border-monitor-border bg-monitor-card/30"
          >
            <ArrowLeftIcon className="h-6 w-6 mr-1" />
            Back to Home
          </button>

          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-gradient-to-br from-primary-600 to-monitor-accent rounded-full flex items-center justify-center mx-auto mb-6 shadow-monitor-glow">
              <DocumentTextIcon className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-monitor-text mb-4">
              Terms of Service
            </h1>
            <p className="text-xl text-monitor-muted max-w-2xl mx-auto">
              Last updated: January 2024
            </p>
          </div>

          <div className="bg-monitor-card border border-monitor-border rounded-2xl p-8 shadow-monitor-card space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-monitor-text mb-4">1. Acceptance of Terms</h2>
              <p className="text-monitor-muted leading-relaxed">
                By accessing and using Smart-Buy AI, you accept and agree to be bound by the terms and provision of this agreement. 
                If you do not agree to abide by the above, please do not use this service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-monitor-text mb-4">2. Use License</h2>
              <p className="text-monitor-muted leading-relaxed mb-4">
                Permission is granted to temporarily download one copy of Smart-Buy AI per device for personal, 
                non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc list-inside text-monitor-muted space-y-2 ml-4">
                <li>modify or copy the materials</li>
                <li>use the materials for any commercial purpose or for any public display</li>
                <li>attempt to reverse engineer any software contained on the website</li>
                <li>remove any copyright or other proprietary notations from the materials</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-monitor-text mb-4">3. Product Information</h2>
              <p className="text-monitor-muted leading-relaxed">
                Smart-Buy AI provides product recommendations and price comparisons based on available data from various sources. 
                While we strive for accuracy, we cannot guarantee that all product information, prices, and availability are current or accurate. 
                Users should verify information directly with retailers before making purchases.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-monitor-text mb-4">4. Privacy Policy</h2>
              <p className="text-monitor-muted leading-relaxed">
                Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your information when you use our service. 
                By using Smart-Buy AI, you agree to the collection and use of information in accordance with our Privacy Policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-monitor-text mb-4">5. User Accounts</h2>
              <p className="text-monitor-muted leading-relaxed">
                When you create an account with us, you must provide information that is accurate, complete, and current at all times. 
                You are responsible for safeguarding the password and for all activities that occur under your account.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-monitor-text mb-4">6. Prohibited Uses</h2>
              <p className="text-monitor-muted leading-relaxed mb-4">
                You may not use our service:
              </p>
              <ul className="list-disc list-inside text-monitor-muted space-y-2 ml-4">
                <li>For any unlawful purpose or to solicit others to perform unlawful acts</li>
                <li>To violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances</li>
                <li>To infringe upon or violate our intellectual property rights or the intellectual property rights of others</li>
                <li>To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
                <li>To submit false or misleading information</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-monitor-text mb-4">7. Disclaimer</h2>
              <p className="text-monitor-muted leading-relaxed">
                The information on this website is provided on an "as is" basis. To the fullest extent permitted by law, 
                this Company excludes all representations, warranties, conditions and terms whether express or implied, 
                statutory or otherwise.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-monitor-text mb-4">8. Limitations</h2>
              <p className="text-monitor-muted leading-relaxed">
                In no event shall Smart-Buy AI or its suppliers be liable for any damages (including, without limitation, 
                damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use 
                the materials on Smart-Buy AI's website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-monitor-text mb-4">9. Revisions</h2>
              <p className="text-monitor-muted leading-relaxed">
                Smart-Buy AI may revise these terms of service at any time without notice. By using this website, 
                you are agreeing to be bound by the then current version of these terms of service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-monitor-text mb-4">10. Contact Information</h2>
              <p className="text-monitor-muted leading-relaxed">
                If you have any questions about these Terms of Service, please contact us at:
              </p>
              <div className="mt-4 p-4 bg-monitor-surface border border-monitor-border rounded-xl">
                <p className="text-monitor-text font-medium">Smart-Buy AI Support</p>
                <p className="text-monitor-muted">Email: support@smartbuyai.com</p>
                <p className="text-monitor-muted">Phone: +91 98765 43210</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}