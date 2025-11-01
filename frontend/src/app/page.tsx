'use client'

import Link from 'next/link'
import { Play, Code, Zap, Shield } from 'lucide-react'
import Header from '@/components/Layout/Header'
import Footer from '@/components/Layout/Footer'

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-50 to-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 animate-fade-in">
                Write, Run, and Test Code
                <span className="text-primary-600 block">Instantly Online</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto animate-slide-up">
                CodeRun is a powerful online code compiler that supports Python and JavaScript. 
                Write your code, run it instantly, and see the results in real-time.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
                <Link href="/editor" className="btn-primary inline-flex items-center">
                  <Play className="w-5 h-5 mr-2" />
                  Start Coding Now
                </Link>
                <Link href="/about" className="btn-secondary inline-flex items-center">
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Why Choose CodeRun?
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Experience the power of cloud-based code execution with our feature-rich platform
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="card p-8 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Code className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Multi-Language Support
                </h3>
                <p className="text-gray-600">
                  Write and execute Python and JavaScript code with full syntax highlighting and error detection.
                </p>
              </div>

              <div className="card p-8 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Zap className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Instant Execution
                </h3>
                <p className="text-gray-600">
                  Run your code instantly and see results in real-time with our fast execution engine.
                </p>
              </div>

              <div className="card p-8 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Secure Environment
                </h3>
                <p className="text-gray-600">
                  Your code runs in a secure, sandboxed environment ensuring safety and privacy.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Start Coding?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Join thousands of developers who use CodeRun for quick prototyping, learning, and testing.
            </p>
            <Link href="/editor" className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-colors duration-200 inline-flex items-center">
              <Play className="w-5 h-5 mr-2" />
              Open Code Editor
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}