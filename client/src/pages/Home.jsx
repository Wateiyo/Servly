import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [statsVisible, setStatsVisible] = useState(false)

  const heroImages = [
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80',
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
  ]

  const testimonials = [
    {
      quote: "Servly has transformed how I find work. I now have consistent gigs with top hotels and the M-Pesa payments are always on time.",
      name: "Sarah Wanjiku",
      role: "Professional Server",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80"
    },
    {
      quote: "Finding qualified hospitality staff used to take days. With Servly, we can fill positions in hours. The quality of talent is consistently excellent.",
      name: "James Ochieng",
      role: "Restaurant Manager",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80"
    },
    {
      quote: "The flexibility is incredible. I work around my studies and still earn enough to support myself. Best decision I've made.",
      name: "Grace Muthoni",
      role: "Event Staff",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80"
    }
  ]

  const trustedLogos = [
    { name: 'Sarova Hotels', initial: 'S' },
    { name: 'Java House', initial: 'J' },
    { name: 'Tribe Hotel', initial: 'T' },
    { name: 'Artcaffe', initial: 'A' },
    { name: 'Hemingways', initial: 'H' },
    { name: 'Radisson Blu', initial: 'R' },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const statsSection = document.getElementById('stats-section')
      if (statsSection) {
        const rect = statsSection.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.75) {
          setStatsVisible(true)
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        {/* Background Image Carousel */}
        <div className="absolute inset-0 z-0">
          {heroImages.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={img}
                alt=""
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-teal-900/80" />
            </div>
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-4xl mx-auto">
            {/* Glassmorphism card */}
            <div className="backdrop-blur-xl bg-white/10 rounded-[2.5rem] p-12 md:p-16 border border-white/20 shadow-2xl text-center">
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                A new force
                <span className="block text-teal-300">in hospitality</span>
              </h1>
              <p className="text-xl md:text-2xl text-teal-100 mb-10 leading-relaxed max-w-2xl mx-auto">
                Join Kenya's largest community of hospitality professionals.
                Find flexible work, build your career, get paid via M-Pesa.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/register"
                  className="bg-white text-teal-700 px-10 py-4 rounded-2xl font-semibold hover:bg-teal-50 transition-all duration-300 text-center shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Find Work
                </Link>
                <Link
                  to="/for-businesses"
                  className="backdrop-blur-md bg-white/10 text-white px-10 py-4 rounded-2xl font-semibold hover:bg-white/20 transition-all duration-300 border border-white/30 text-center"
                >
                  Hire Talent
                </Link>
              </div>
            </div>

            {/* Slide Indicators */}
            <div className="flex gap-2 mt-8 justify-center">
              {heroImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide ? 'w-8 bg-white' : 'w-4 bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 font-medium mb-8">
            Trusted by over 500 businesses across Kenya
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {trustedLogos.map((logo, index) => (
              <div
                key={index}
                className="flex items-center justify-center w-20 h-20 bg-white rounded-2xl shadow-sm border border-gray-100"
              >
                <span className="text-2xl font-bold text-gray-400">{logo.initial}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '10,000+', label: 'Professionals' },
              { number: '500+', label: 'Businesses' },
              { number: '50,000+', label: 'Gigs Completed' },
              { number: 'KES 100M+', label: 'Paid Out' },
            ].map((stat, index) => (
              <div
                key={index}
                className={`text-center transform transition-all duration-700 ${
                  statsVisible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-8 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="bg-teal-50 rounded-3xl p-6">
                  <div className="text-3xl md:text-4xl font-bold text-teal-600 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - Enhanced */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How Servly Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get started in minutes and find your next opportunity
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                step: '01',
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                ),
                title: 'Create Your Profile',
                description: 'Sign up in 2 minutes. Add your skills, experience, certifications, and set your availability.'
              },
              {
                step: '02',
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                ),
                title: 'Browse & Apply',
                description: 'Find gigs that match your skills. Apply instantly and get notified when you\'re selected.'
              },
              {
                step: '03',
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: 'Work & Get Paid',
                description: 'Complete your gig, get rated, and receive payment directly to your M-Pesa every week.'
              }
            ].map((item, index) => (
              <div key={index} className="relative group">
                <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 h-full">
                  <div className="w-14 h-14 bg-teal-100 rounded-2xl flex items-center justify-center text-teal-600 mb-6">
                    {item.icon}
                  </div>
                  <div className="text-sm font-bold text-teal-600 mb-2">STEP {item.step}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-teal-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Loved by professionals
            </h2>
            <p className="text-xl text-teal-100">
              See what our community has to say
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="backdrop-blur-xl bg-white/95 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">"{testimonial.quote}"</p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-2xl object-cover"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dual Path Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* For Professionals */}
            <div className="bg-teal-50 rounded-[2.5rem] p-10 border border-teal-100">
              <div className="inline-block bg-teal-600 text-white text-sm font-semibold px-4 py-2 rounded-xl mb-6">
                FOR PROFESSIONALS
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Find flexible work that fits your life
              </h3>
              <ul className="space-y-4 mb-8">
                {[
                  'Choose when and where you work',
                  'Weekly M-Pesa payments guaranteed',
                  'Build your reputation with reviews',
                  'Access to top hotels, restaurants & events',
                  'Insurance coverage on every gig'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-teal-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 bg-teal-600 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-teal-700 transition-colors"
              >
                Start Finding Work
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            {/* For Businesses */}
            <div className="bg-gray-100 rounded-[2.5rem] p-10 border border-gray-200">
              <div className="inline-block bg-gray-900 text-white text-sm font-semibold px-4 py-2 rounded-xl mb-6">
                FOR BUSINESSES
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Staff your venue in minutes, not days
              </h3>
              <ul className="space-y-4 mb-8">
                {[
                  'Post gigs and get applicants instantly',
                  'Access vetted, rated professionals',
                  'No recruitment fees or long-term contracts',
                  'Secure payments & invoicing',
                  'Dedicated support for large events'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-gray-900 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/for-businesses"
                className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-gray-800 transition-colors"
              >
                Start Hiring
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-teal-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="backdrop-blur-xl bg-white/10 rounded-[2.5rem] p-12 border border-white/20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to get started?
            </h2>
            <p className="text-xl text-teal-100 mb-10 max-w-2xl mx-auto">
              Join thousands of hospitality professionals and businesses already using Servly
              to connect, work, and grow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="bg-white text-teal-700 px-10 py-4 rounded-2xl font-semibold hover:bg-teal-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Create Free Account
              </Link>
              <Link
                to="/about"
                className="backdrop-blur-md bg-white/10 text-white px-10 py-4 rounded-2xl font-semibold hover:bg-white/20 transition-all duration-300 border border-white/30"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
