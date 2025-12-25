'use client'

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

interface PDFPreviewProps {
  productData: ProductData
}

export default function PDFPreview({ productData }: PDFPreviewProps) {
  const colors = {
    blue: { primary: 'bg-blue-600', secondary: 'bg-blue-200', accent: 'text-blue-900' },
    purple: { primary: 'bg-purple-600', secondary: 'bg-purple-200', accent: 'text-purple-900' },
    green: { primary: 'bg-green-600', secondary: 'bg-green-200', accent: 'text-green-900' },
    orange: { primary: 'bg-orange-600', secondary: 'bg-orange-200', accent: 'text-orange-900' },
  }

  const colorScheme = colors[productData.color as keyof typeof colors] || colors.blue

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-slate-800 mb-4">Live Preview</h2>

      {/* Cover Page Preview */}
      <div className={`pdf-preview aspect-[8.5/11] p-8 relative ${colorScheme.primary}`}>
        <div className={`absolute top-4 right-4 w-24 h-24 ${colorScheme.secondary} rounded-full opacity-50`}></div>
        <div className={`absolute bottom-4 left-4 w-32 h-32 ${colorScheme.secondary} rounded-full opacity-50`}></div>

        <div className="relative h-full flex flex-col justify-center items-center text-white text-center px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
            {productData.title || 'Your Product Title'}
          </h1>
          <p className="text-lg md:text-xl mb-8 opacity-90">
            {productData.subtitle || 'Your Subtitle Here'}
          </p>
          <p className="text-sm italic opacity-80 absolute bottom-16">
            by {productData.author || 'Author Name'}
          </p>
          <div className="absolute bottom-8 bg-white text-slate-900 px-6 py-2 rounded-lg font-bold">
            {productData.price || '$47'}
          </div>
        </div>
      </div>

      {/* Content Page Preview */}
      <div className="pdf-preview aspect-[8.5/11] p-8">
        <div className={`${colorScheme.primary} -mx-8 -mt-8 px-8 py-4 mb-6`}>
          <h2 className="text-2xl font-bold text-white text-center">What You'll Get</h2>
        </div>

        <div className="space-y-4">
          <p className="text-sm text-slate-700 leading-relaxed">
            {productData.description || 'Your product description will appear here...'}
          </p>

          <div>
            <h3 className={`text-lg font-bold ${colorScheme.accent} mb-3`}>Key Features:</h3>
            <ul className="space-y-2">
              {productData.features.filter(f => f.trim()).map((feature, index) => (
                <li key={index} className="flex items-start text-sm text-slate-700">
                  <span className={`${colorScheme.primary} w-2 h-2 rounded-full mt-1.5 mr-3 flex-shrink-0`}></span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {productData.testimonial && (
            <div className={`${colorScheme.secondary} p-4 rounded-lg mt-6`}>
              <p className={`text-xs italic ${colorScheme.accent} text-center`}>
                {productData.testimonial}
              </p>
            </div>
          )}
        </div>

        <div className="absolute bottom-4 left-0 right-0 text-center">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} {productData.author}
          </p>
        </div>
      </div>
    </div>
  )
}
