'use client'

import { useState } from 'react'
import PDFGenerator from './components/PDFGenerator'
import PDFPreview from './components/PDFPreview'

export default function Home() {
  const [productData, setProductData] = useState({
    title: 'The Ultimate Guide to Digital Success',
    subtitle: 'Master Your Skills in 30 Days',
    author: 'Your Name',
    description: 'Transform your journey with proven strategies and actionable insights. This comprehensive guide will help you achieve your goals faster than you ever thought possible.',
    features: [
      'Step-by-step action plans',
      'Expert tips and strategies',
      'Real-world case studies',
      'Downloadable templates',
      'Lifetime access to updates'
    ],
    price: '$47',
    testimonial: '"This changed everything for me. Within weeks, I saw incredible results!" - Happy Customer',
    color: 'blue'
  })

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Premium Digital Product Creator
          </h1>
          <p className="text-slate-600 text-lg">
            Design, customize, and download your professional PDF product
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <PDFGenerator
              productData={productData}
              setProductData={setProductData}
            />
          </div>

          <div className="lg:sticky lg:top-8 h-fit">
            <PDFPreview productData={productData} />
          </div>
        </div>
      </div>
    </main>
  )
}
