import Link from 'next/link'
import { Code, Zap, Shield, Users, Globe, Heart } from 'lucide-react'
import Header from '@/components/Layout/Header'
import Footer from '@/components/Layout/Footer'

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-50 to-white py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About CodeRun
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Empowering developers with a fast, secure, and accessible online code execution platform
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                CodeRun was built to democratize code execution and make programming more accessible. 
                Whether you're learning to code, prototyping ideas, or teaching others, we provide 
                the tools you need to write and run code instantly, anywhere.
              </p>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Platform Features</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <Code className="w-10 h-10 text-primary-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Syntax Highlighting
                </h3>
                <p className="text-gray-600">
                  Full syntax highlighting and code completion powered by Monaco Editor, 
                  the same editor used in VS Code.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <Zap className="w-10 h-10 text-primary-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Fast Execution
                </h3>
                <p className="text-gray-600">
                  Lightning-fast code execution with real-time output and error reporting 
                  to help you debug quickly.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <Shield className="w-10 h-10 text-primary-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Secure Sandbox
                </h3>
                <p className="text-gray-600">
                  All code runs in isolated, secure containers to protect both 
                  your data and our infrastructure.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <Users className="w-10 h-10 text-primary-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Accessible Design
                </h3>
                <p className="text-gray-600">
                  Built with accessibility in mind, featuring keyboard navigation, 
                  screen reader support, and high contrast themes.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <Globe className="w-10 h-10 text-primary-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Cross-Platform
                </h3>
                <p className="text-gray-600">
                  Works seamlessly across all devices and browsers. 
                  No installation required - just open and start coding.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <Heart className="w-10 h-10 text-primary-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Open Source
                </h3>
                <p className="text-gray-600">
                  Built with modern web technologies and open source principles. 
                  Contributions and feedback are always welcome.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Built With</h2>
              <p className="text-lg text-gray-600">
                CodeRun is built using modern, reliable technologies
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Frontend</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Next.js 14 with TypeScript</li>
                  <li>• React 18 with modern hooks</li>
                  <li>• Tailwind CSS for styling</li>
                  <li>• Monaco Editor for code editing</li>
                  <li>• Lucide React for icons</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Backend</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Next.js App Router API Routes</li>
                  <li>• MongoDB with Mongoose (lazy persistence)</li>
                  <li>• Isolated Node VM &amp; Python subprocess execution</li>
                  <li>• Joi request validation &amp; rate limiting</li>
                  <li>• Comprehensive error handling</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Start Coding?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Experience the power of CodeRun for yourself
            </p>
            <Link 
              href="/editor" 
              className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-colors duration-200 inline-block"
            >
              Try CodeRun Now
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}