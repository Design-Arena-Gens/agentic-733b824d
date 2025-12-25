'use client'

import { jsPDF } from 'jspdf'

interface ProductData {
  title: string
  subtitle: string
  author: string
  description: string
  features: string[]
  price: string
  testimonial: string
  color: string
}

interface PDFGeneratorProps {
  productData: ProductData
  setProductData: (data: ProductData) => void
}

type ColorTuple = [number, number, number]

interface ColorScheme {
  primary: ColorTuple
  secondary: ColorTuple
  accent: ColorTuple
}

export default function PDFGenerator({ productData, setProductData }: PDFGeneratorProps) {
  const colors: Record<string, ColorScheme> = {
    blue: { primary: [59, 130, 246], secondary: [147, 197, 253], accent: [30, 64, 175] },
    purple: { primary: [147, 51, 234], secondary: [216, 180, 254], accent: [88, 28, 135] },
    green: { primary: [34, 197, 94], secondary: [134, 239, 172], accent: [21, 128, 61] },
    orange: { primary: [249, 115, 22], secondary: [254, 215, 170], accent: [154, 52, 18] },
  }

  const handleInputChange = (field: string, value: string | string[]) => {
    setProductData({ ...productData, [field]: value })
  }

  const handleFeatureChange = (index: number, value: string) => {
    const newFeatures = [...productData.features]
    newFeatures[index] = value
    setProductData({ ...productData, features: newFeatures })
  }

  const addFeature = () => {
    setProductData({ ...productData, features: [...productData.features, ''] })
  }

  const removeFeature = (index: number) => {
    const newFeatures = productData.features.filter((_, i) => i !== index)
    setProductData({ ...productData, features: newFeatures })
  }

  const generatePDF = () => {
    const doc = new jsPDF()
    const pageWidth = doc.internal.pageSize.getWidth()
    const pageHeight = doc.internal.pageSize.getHeight()

    const colorScheme = colors[productData.color as keyof typeof colors] || colors.blue

    // Cover Page
    doc.setFillColor(...colorScheme.primary)
    doc.rect(0, 0, pageWidth, pageHeight, 'F')

    // Decorative elements
    doc.setFillColor(...colorScheme.secondary)
    doc.circle(pageWidth - 30, 30, 40, 'F')
    doc.circle(20, pageHeight - 30, 50, 'F')

    // Title
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(32)
    doc.setFont('helvetica', 'bold')
    const titleLines = doc.splitTextToSize(productData.title, pageWidth - 40)
    doc.text(titleLines, pageWidth / 2, 80, { align: 'center' })

    // Subtitle
    doc.setFontSize(18)
    doc.setFont('helvetica', 'normal')
    const subtitleLines = doc.splitTextToSize(productData.subtitle, pageWidth - 40)
    doc.text(subtitleLines, pageWidth / 2, 110, { align: 'center' })

    // Author
    doc.setFontSize(14)
    doc.setFont('helvetica', 'italic')
    doc.text(`by ${productData.author}`, pageWidth / 2, pageHeight - 50, { align: 'center' })

    // Price badge
    doc.setFillColor(255, 255, 255)
    doc.roundedRect(pageWidth / 2 - 25, pageHeight - 35, 50, 15, 3, 3, 'F')
    doc.setTextColor(...colorScheme.primary)
    doc.setFont('helvetica', 'bold')
    doc.text(productData.price, pageWidth / 2, pageHeight - 25, { align: 'center' })

    // Page 2 - Description and Features
    doc.addPage()
    doc.setFillColor(255, 255, 255)
    doc.rect(0, 0, pageWidth, pageHeight, 'F')

    // Header bar
    doc.setFillColor(...colorScheme.primary)
    doc.rect(0, 0, pageWidth, 30, 'F')
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(20)
    doc.setFont('helvetica', 'bold')
    doc.text('What You\'ll Get', pageWidth / 2, 20, { align: 'center' })

    // Description
    doc.setTextColor(60, 60, 60)
    doc.setFontSize(12)
    doc.setFont('helvetica', 'normal')
    const descLines = doc.splitTextToSize(productData.description, pageWidth - 40)
    doc.text(descLines, 20, 50)

    // Features
    doc.setFontSize(16)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(...colorScheme.accent)
    doc.text('Key Features:', 20, 90)

    doc.setFontSize(11)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(60, 60, 60)
    let yPos = 105
    productData.features.forEach((feature, index) => {
      if (feature.trim()) {
        doc.setFillColor(...colorScheme.primary)
        doc.circle(25, yPos - 2, 2, 'F')
        const featureLines = doc.splitTextToSize(feature, pageWidth - 50)
        doc.text(featureLines, 32, yPos)
        yPos += featureLines.length * 7 + 5
      }
    })

    // Testimonial box
    if (productData.testimonial && yPos < pageHeight - 60) {
      doc.setFillColor(...colorScheme.secondary)
      doc.roundedRect(15, yPos + 10, pageWidth - 30, 40, 5, 5, 'F')
      doc.setFontSize(10)
      doc.setFont('helvetica', 'italic')
      doc.setTextColor(...colorScheme.accent)
      const testimonialLines = doc.splitTextToSize(productData.testimonial, pageWidth - 50)
      doc.text(testimonialLines, pageWidth / 2, yPos + 25, { align: 'center' })
    }

    // Footer
    doc.setFontSize(8)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(150, 150, 150)
    doc.text('© ' + new Date().getFullYear() + ' ' + productData.author, pageWidth / 2, pageHeight - 10, { align: 'center' })

    // Save PDF
    const filename = productData.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()
    doc.save(`${filename}.pdf`)
  }

  return (
    <div className="bg-white rounded-xl shadow-xl p-6 md:p-8">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Customize Your Product</h2>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Product Title
          </label>
          <input
            type="text"
            value={productData.title}
            onChange={(e) => handleInputChange('title', e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Subtitle
          </label>
          <input
            type="text"
            value={productData.subtitle}
            onChange={(e) => handleInputChange('subtitle', e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Author Name
          </label>
          <input
            type="text"
            value={productData.author}
            onChange={(e) => handleInputChange('author', e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Description
          </label>
          <textarea
            value={productData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            rows={3}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Features
          </label>
          {productData.features.map((feature, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                type="text"
                value={feature}
                onChange={(e) => handleFeatureChange(index, e.target.value)}
                className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder={`Feature ${index + 1}`}
              />
              <button
                onClick={() => removeFeature(index)}
                className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                ✕
              </button>
            </div>
          ))}
          <button
            onClick={addFeature}
            className="btn-secondary w-full mt-2"
          >
            + Add Feature
          </button>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Price
          </label>
          <input
            type="text"
            value={productData.price}
            onChange={(e) => handleInputChange('price', e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Testimonial
          </label>
          <textarea
            value={productData.testimonial}
            onChange={(e) => handleInputChange('testimonial', e.target.value)}
            rows={2}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Color Theme
          </label>
          <div className="flex gap-3">
            {Object.keys(colors).map((color) => (
              <button
                key={color}
                onClick={() => handleInputChange('color', color)}
                className={`w-12 h-12 rounded-lg transition-all ${
                  productData.color === color ? 'ring-4 ring-slate-400 scale-110' : ''
                }`}
                style={{
                  backgroundColor: `rgb(${colors[color as keyof typeof colors].primary.join(',')})`
                }}
              />
            ))}
          </div>
        </div>

        <button
          onClick={generatePDF}
          className="btn-primary w-full mt-6"
        >
          Download PDF Product
        </button>
      </div>
    </div>
  )
}
