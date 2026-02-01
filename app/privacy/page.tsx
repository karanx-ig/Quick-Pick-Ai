'use client'

import { useRouter } from 'next/navigation'
import Header from '../components/Header'
import { ArrowLeftIcon, ShieldCheckIcon } from '@heroicons/react/24/outline'

export default function PrivacyPage() {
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
            <div className="w-20 h-20 bg-gradient-to-br from-monitor-success to-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-monitor-glow">
              <ShieldCheckIcon className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-monitor-text mb-4">
              Privacy Policy
            </h1>
            <p className="text-xl text-monitor-muted max-w-2xl mx-auto">
              Last updated: January 2024
            </p>
          </div>

          <div className="bg-monitor-card border border-monitor-border rounded-2xl p-8 shadow-monitor-card space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-monitor-text mb-4">1. Information We Collect</h2>
              <p className="text-monitor-muted leading-relaxed mb-4">
                We collect information you provide directly to us, such as when you create an account, use our services, or contact us for support.
              </p>
              <div className="space-y-3">
                <div>
                  <h3 className="text-lg font-semibold text-monitor-text mb-2">Personal Information</h3>
                  <ul className="list-disc list-inside text-monitor-muted space-y-1 ml-4">
                    <li>Name and email address</li>
                    <li>Account credentials</li>
                    <li>Profile information</li>
                    <li>Communication preferences</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-monitor-text mb-2">Usage Information</h3>
                  <ul className="list-disc list-inside text-monitor-muted space-y-1 ml-4">
                    <li>Search queries and preferences</li>
                    <li>Product views and comparisons</li>
                    <li>Device and browser information</li>
                    <li>IP address and location data</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-monitor-text mb-4">2. How We Use Your Information</h2>
              <p className="text-monitor-muted leading-relaxed mb-4">
                We use the information we collect to provide, maintain, and improve our services:
              </p>
              <ul className="list-disc list-inside text-monitor-muted space-y-2 ml-4">
                <li>Provide personalized product recommendations</li>
                <li>Compare prices across different platforms</li>
                <li>Send price alerts and notifications</li>
                <li>Improve our AI algorithms and user experience</li>
                <li>Communicate with you about our services</li>
                <li>Detect and prevent fraud or abuse</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-monitor-text mb-4">3. Information Sharing</h2>
              <p className="text-monitor-muted leading-relaxed mb-4">
                We do not sell, trade, or otherwise transfer your personal information to third parties except in the following circumstances:
              </p>
              <ul className="list-disc list-inside text-monitor-muted space-y-2 ml-4">
                <li>With your explicit consent</li>
                <li>To comply with legal obligations</li>
                <li>To protect our rights and safety</li>
                <li>With trusted service providers who assist in our operations</li>
                <li>In connection with a business transfer or merger</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-monitor-text mb-4">4. Data Security</h2>
              <p className="text-monitor-muted leading-relaxed">
                We implement appropriate technical and organizational measures to protect your personal information against 
                unauthorized access, alteration, disclosure, or destruction. This includes encryption, secure servers, 
                and regular security assessments.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-monitor-text mb-4">5. Cookies and Tracking</h2>
              <p className="text-monitor-muted leading-relaxed mb-4">
                We use cookies and similar tracking technologies to enhance your experience:
              </p>
              <ul className="list-disc list-inside text-monitor-muted space-y-2 ml-4">
                <li>Essential cookies for website functionality</li>
                <li>Analytics cookies to understand usage patterns</li>
                <li>Preference cookies to remember your settings</li>
                <li>Marketing cookies for personalized content</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-monitor-text mb-4">6. Your Rights</h2>
              <p className="text-monitor-muted leading-relaxed mb-4">
                You have the following rights regarding your personal information:
              </p>
              <ul className="list-disc list-inside text-monitor-muted space-y-2 ml-4">
                <li>Access and review your personal data</li>
                <li>Correct inaccurate or incomplete information</li>
                <li>Delete your account and associated data</li>
                <li>Export your data in a portable format</li>
                <li>Opt-out of marketing communications</li>
                <li>Restrict or object to certain processing</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-monitor-text mb-4">7. Data Retention</h2>
              <p className="text-monitor-muted leading-relaxed">
                We retain your personal information for as long as necessary to provide our services and fulfill the purposes 
                outlined in this policy. When you delete your account, we will delete or anonymize your personal information 
                within 30 days, except where we are required to retain it for legal purposes.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-monitor-text mb-4">8. Children's Privacy</h2>
              <p className="text-monitor-muted leading-relaxed">
                Our services are not intended for children under 13 years of age. We do not knowingly collect personal 
                information from children under 13. If we become aware that we have collected such information, 
                we will take steps to delete it promptly.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-monitor-text mb-4">9. International Transfers</h2>
              <p className="text-monitor-muted leading-relaxed">
                Your information may be transferred to and processed in countries other than your own. We ensure that 
                such transfers comply with applicable data protection laws and implement appropriate safeguards to 
                protect your information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-monitor-text mb-4">10. Changes to This Policy</h2>
              <p className="text-monitor-muted leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify you of any material changes by 
                posting the new policy on this page and updating the "Last updated" date. Your continued use of our 
                services after such changes constitutes acceptance of the updated policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-monitor-text mb-4">11. Contact Us</h2>
              <p className="text-monitor-muted leading-relaxed mb-4">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="p-4 bg-monitor-surface border border-monitor-border rounded-xl">
                <p className="text-monitor-text font-medium">Smart-Buy AI Privacy Team</p>
                <p className="text-monitor-muted">Email: privacy@smartbuyai.com</p>
                <p className="text-monitor-muted">Phone: +91 98765 43210</p>
                <p className="text-monitor-muted">Address: 123 Tech Park, Bangalore, Karnataka 560001, India</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}