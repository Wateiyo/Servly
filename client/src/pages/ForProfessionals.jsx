import { Link } from 'react-router-dom'

const ForProfessionals = () => {
  const roles = [
    { title: 'Barista', icon: '☕', description: 'Coffee service & beverage preparation' },
    { title: 'Waiter/Waitress', icon: '🍽️', description: 'Table service & guest experience' },
    { title: 'Chef', icon: '👨‍🍳', description: 'Kitchen preparation & cooking' },
    { title: 'Bartender', icon: '🍸', description: 'Beverage mixing & bar service' },
    { title: 'Host/Hostess', icon: '🎭', description: 'Guest reception & seating' },
    { title: 'Kitchen Staff', icon: '🥘', description: 'Food prep & kitchen support' },
  ]

  const steps = [
    {
      number: '01',
      title: 'Create Your Profile',
      description: 'Sign up in minutes. Add your experience, skills, and availability preferences.',
    },
    {
      number: '02',
      title: 'Browse Available Gigs',
      description: 'Find shifts that match your schedule and preferred locations across Nairobi.',
    },
    {
      number: '03',
      title: 'Apply & Get Confirmed',
      description: 'Submit applications instantly. Businesses review and confirm you for shifts.',
    },
    {
      number: '04',
      title: 'Work & Get Paid',
      description: 'Complete your shift and receive weekly payments directly to your M-Pesa.',
    },
  ]

  const protections = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: 'Payment Protection',
      description: 'Your earnings are secured. Get paid for every completed shift, guaranteed through our escrow system.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Weekly M-Pesa Payments',
      description: 'No chasing invoices. Receive your earnings automatically every week, directly to your mobile money.',
    },
  ]

  const features = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Total Flexibility',
      description: 'Choose when and where you work. Accept shifts that fit your life, not the other way around.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      ),
      title: 'Zero Admin Hassle',
      description: 'We handle contracts, invoicing, and payments. You focus on what you do best—delivering great service.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      title: 'Grow Your Career',
      description: 'Build your reputation with ratings and reviews. Unlock premium gigs and higher pay as you level up.',
    },
  ]

  return (
    <div className="bg-white">
      {/* Hero Section - Brigad Style */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div className="mb-12 lg:mb-0">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6">
                Less boredom.<br />
                <span className="text-teal-600">More freedom.</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-lg">
                Choose when and where you work—not the other way around. Find flexible hospitality shifts across Nairobi.
              </p>
              <Link
                to="/register"
                className="inline-flex items-center bg-teal-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-teal-700 transition-colors shadow-lg hover:shadow-xl"
              >
                Sign up for free
                <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            {/* Image Grid - Mosaic Style */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-teal-100 to-teal-200 rounded-2xl h-48 flex items-center justify-center">
                  <span className="text-6xl">☕</span>
                </div>
                <div className="bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl h-32 flex items-center justify-center">
                  <span className="text-5xl">🍽️</span>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl h-32 flex items-center justify-center">
                  <span className="text-5xl">👨‍🍳</span>
                </div>
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl h-48 flex items-center justify-center">
                  <span className="text-6xl">🍸</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries & Roles */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Find work in hospitality</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Browse opportunities across all hospitality roles. From coffee shops to fine dining, events to hotels.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {roles.map((role) => (
              <div
                key={role.title}
                className="bg-white p-6 rounded-2xl border border-gray-200 hover:border-teal-300 hover:shadow-lg transition-all duration-300 cursor-pointer group"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-teal-100 transition-colors">
                    <span className="text-2xl">{role.icon}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{role.title}</h3>
                    <p className="text-sm text-gray-600">{role.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - Process Steps */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How it works</h2>
            <p className="text-lg text-gray-600">Get started in four simple steps</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-200" />
                )}

                <div className="relative bg-white">
                  <div className="w-16 h-16 bg-teal-600 rounded-2xl flex items-center justify-center mb-6">
                    <span className="text-white font-bold text-xl">{step.number}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Protections Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">You're protected</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Work with confidence knowing your payments are secured and processed automatically.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {protections.map((item) => (
              <div key={item.title} className="bg-white p-8 rounded-2xl border border-gray-200">
                <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center text-teal-600 mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why professionals choose Servly</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join thousands of hospitality professionals who've found a better way to work.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="text-center p-6">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center text-teal-600 mx-auto mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/about"
              className="inline-flex items-center text-teal-600 font-semibold hover:text-teal-700 transition-colors"
            >
              Discover more features
              <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-br from-teal-600 to-teal-700">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to take control of your schedule?
          </h2>
          <p className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto">
            Create your free profile in minutes and start browsing available shifts today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-white text-teal-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-teal-50 transition-colors shadow-lg"
            >
              Get started free
            </Link>
            <Link
              to="/about"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-colors"
            >
              Learn more
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ForProfessionals
