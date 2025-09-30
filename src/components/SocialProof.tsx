import Image from 'next/image'

export default function SocialProof() {
  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Marketing Director',
      company: 'TechStart Inc.',
      content: 'ComplianceKit saved us hours of legal work! We went from confused about GDPR to fully compliant in under an hour.',
      rating: 5,
      avatar: '/avatars/sarah.jpg'
    },
    {
      name: 'Mike Rodriguez',
      role: 'E-commerce Manager',
      company: 'ShopLocal',
      content: 'The cookie scanner found trackers we didn\'t even know we had. Our consent rates improved by 40% with their optimized banner.',
      rating: 5,
      avatar: '/avatars/mike.jpg'
    },
    {
      name: 'Emily Watson',
      role: 'Legal Counsel',
      company: 'GrowthCorp',
      content: 'Finally, a privacy compliance tool that lawyers can actually recommend. Thorough, accurate, and constantly updated.',
      rating: 5,
      avatar: '/avatars/emily.jpg'
    }
  ]

  const companies = [
    { name: 'TechStart Inc.', logo: '/logos/techstart.svg' },
    { name: 'ShopLocal', logo: '/logos/shoplocal.svg' },
    { name: 'GrowthCorp', logo: '/logos/growthcorp.svg' },
    { name: 'Digital Agency', logo: '/logos/digital-agency.svg' },
    { name: 'Startup Hub', logo: '/logos/startup-hub.svg' },
    { name: 'WebCraft', logo: '/logos/webcraft.svg' }
  ]

  const stats = [
    { label: 'Websites Protected', value: '10,000+' },
    { label: 'Privacy Policies Generated', value: '25,000+' },
    { label: 'Average Setup Time', value: '8 minutes' },
    { label: 'Compliance Score', value: '99.9%' }
  ]

  return (
    <div className="py-24 sm:py-32 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Stats Section */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Trusted by Thousands of Businesses
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Join the growing number of businesses that trust ComplianceKit for their privacy compliance needs.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 mb-16">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-primary-600">{stat.value}</div>
              <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Company Logos */}
        <div className="mb-16">
          <p className="text-center text-sm font-semibold text-gray-500 mb-8">
            TRUSTED BY LEADING COMPANIES
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {companies.map((company) => (
              <div key={company.name} className="flex items-center justify-center h-12 w-32">
                <span className="text-lg font-semibold text-gray-400">{company.name}</span>
                {/* In production, replace with actual logo images */}
                {/* <Image 
                  src={company.logo} 
                  alt={company.name}
                  width={128}
                  height={48}
                  className="opacity-60 hover:opacity-100 transition-opacity"
                /> */}
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-primary-600 font-semibold">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </span>
                  {/* In production, replace with actual avatar */}
                  {/* <Image 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="rounded-full"
                  /> */}
                </div>
                <div className="ml-4">
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                  <div className="text-sm text-gray-500">{testimonial.company}</div>
                </div>
              </div>
              
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              <blockquote className="text-gray-600 italic">
                "{testimonial.content}"
              </blockquote>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-lg font-medium text-gray-900 mb-4">
            Ready to join them?
          </p>
          <button className="btn-primary text-lg px-8 py-3">
            Start Your Free Trial
          </button>
        </div>
      </div>
    </div>
  )
}
