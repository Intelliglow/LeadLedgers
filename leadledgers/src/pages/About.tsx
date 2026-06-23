export default function About() {
  const values = [
    {
      title: 'Integrity',
      description: 'We uphold the highest ethical standards in all our dealings.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: 'Excellence',
      description: 'We strive for quality and precision in everything we do.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      )
    },
    {
      title: 'Client-Focused',
      description: 'Your success is our priority. We listen and adapt to your needs.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      title: 'Innovation',
      description: 'We embrace modern tools and methodologies to deliver better results.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    }
  ]

  return (
    <div className="min-h-screen bg-[#1a0000]">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#2a0000] via-[#1a0000] to-[#3b0000] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-300 mb-4">About Us</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Learn more about Lead Ledgers and our commitment to excellence
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 bg-[#1a0000]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-300 mb-4">About Us</h2>
          </div>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-400 leading-relaxed mb-6">
              Lead Ledgers Pvt Ltd is a professional services firm specializing in outsourced accounting, taxation, payroll, business management, secretarial services, and financial advisory. With a team of highly skilled professionals, we offer a wide range of tailored solutions to help businesses of all sizes streamline their operations, enhance financial performance, and ensure compliance with ever-evolving regulations.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Founded with the goal of simplifying complex financial and administrative tasks, we leverage the latest technologies and industry expertise to provide our clients with accurate, timely, and strategic financial insights. Our approach is built on trust, integrity, and a deep commitment to the success of our clients. Whether you're a small business looking to manage your finances efficiently or a larger organization requiring advanced advisory services, Lead Ledgers Pvt Ltd is here to support you every step of the way.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-maroon-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.05))]"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-8">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Our Mission</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            At Lead Ledgers Pvt Ltd, our mission is to empower businesses with comprehensive, reliable, and innovative outsourced accounting and business management services. We are committed to delivering exceptional financial solutions, including taxation, payroll, secretarial services, and financial advisory, that enhance our clients' operational efficiency and foster growth. We aim to be a trusted partner for businesses, ensuring their financial health is optimized and their compliance requirements are met, allowing them to focus on their core operations.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#1a0000]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-300 mb-4">Our Values</h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-[#2a0000] to-[#1a0000] rounded-2xl p-8 border border-maroon-dark hover:border-maroon hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-maroon-gradient flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <div className="text-white">
                    {value.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-300 mb-3">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
