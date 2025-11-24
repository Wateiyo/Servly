import { Link } from 'react-router-dom'

const About = () => {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-6">About Servly</h1>
            <p className="text-xl text-gray-300">
              Transforming how hospitality businesses and professionals connect in Kenya.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-6">Our Mission</h2>
          <p className="text-gray-600 mb-4">
            Servly was built to solve the challenges facing Kenya's hospitality industry: businesses
            struggle to find reliable staff on short notice, while skilled professionals lack access
            to flexible work opportunities.
          </p>
          <p className="text-gray-600">
            We're creating a platform where quality meets convenience—connecting businesses with
            vetted professionals who are ready to work, while giving workers the freedom to earn
            on their own terms.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">🤝</span>
              </div>
              <h3 className="font-semibold mb-2">Trust</h3>
              <p className="text-gray-600 text-sm">Building reliable connections between businesses and professionals.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">⚡</span>
              </div>
              <h3 className="font-semibold mb-2">Speed</h3>
              <p className="text-gray-600 text-sm">Getting the right people to the right places, fast.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">💪</span>
              </div>
              <h3 className="font-semibold mb-2">Empowerment</h3>
              <p className="text-gray-600 text-sm">Giving professionals control over their careers and earnings.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-teal-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">Join the Servly Community</h2>
          <p className="text-teal-100 mb-6">Whether you're looking for work or looking to hire, we're here to help.</p>
          <Link
            to="/register"
            className="bg-white text-teal-700 px-6 py-3 rounded-lg font-semibold hover:bg-teal-50 transition-colors inline-block"
          >
            Get Started
          </Link>
        </div>
      </section>
    </div>
  )
}

export default About
