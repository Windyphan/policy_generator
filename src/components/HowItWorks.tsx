import { 
  MagnifyingGlassIcon, 
  DocumentTextIcon, 
  PaintBrushIcon, 
  CodeBracketIcon 
} from '@heroicons/react/24/outline'

export default function HowItWorks() {
  const steps = [
    {
      id: 1,
      title: 'Scan',
      description: 'Enter your URL to find all cookies and trackers.',
      icon: MagnifyingGlassIcon,
      details: 'Our advanced scanner automatically detects all cookies, tracking pixels, and third-party scripts on your website.'
    },
    {
      id: 2,
      title: 'Generate',
      description: 'Answer a few simple questions to create your legal policies.',
      icon: DocumentTextIcon,
      details: 'Complete a guided wizard to generate GDPR and CCPA compliant Privacy Policy and Terms of Service.'
    },
    {
      id: 3,
      title: 'Customize',
      description: 'Design a consent banner that matches your brand.',
      icon: PaintBrushIcon,
      details: 'Choose colors, layout, and text to create a consent banner that fits seamlessly with your website design.'
    },
    {
      id: 4,
      title: 'Install',
      description: 'Copy and paste one line of code onto your website.',
      icon: CodeBracketIcon,
      details: 'Add a single script tag to your website and you\'re instantly compliant. No technical expertise required.'
    }
  ]

  return (
    <div className="py-24 sm:py-32 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Get your website compliant in just 4 simple steps. No legal expertise or technical skills required.
          </p>
        </div>
        
        <div className="mx-auto mt-16 max-w-6xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={step.id} className="relative">
                {/* Connection line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-primary-200 -translate-x-1/2 z-0" 
                       style={{ width: 'calc(100% - 3rem)' }} />
                )}
                
                <div className="relative card text-center hover:shadow-lg transition-shadow duration-300">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 mb-4">
                    <step.icon className="h-8 w-8 text-primary-600" aria-hidden="true" />
                  </div>
                  
                  <div className="absolute -top-3 -left-3 flex h-8 w-8 items-center justify-center rounded-full bg-primary-600 text-white text-sm font-bold">
                    {step.id}
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-3">
                    {step.description}
                  </p>
                  
                  <p className="text-sm text-gray-500">
                    {step.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-lg font-medium text-gray-900 mb-4">
            Ready to get started?
          </p>
          <button className="btn-primary text-lg px-8 py-3">
            Start Your Free Scan
          </button>
        </div>
      </div>
    </div>
  )
}
