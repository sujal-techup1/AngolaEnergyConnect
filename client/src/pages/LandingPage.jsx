import { useState } from 'react';
import { Menu, X, ChevronRight, Briefcase, Users, Shield, Globe, CheckCircle, MapPin, BarChart3, Smartphone, Monitor, Clock, Award, TrendingUp } from 'lucide-react';
import heroImage from '@assets/generated_images/Oil_rig_hero_image_64ef2c85.png';
import adminMockup from '@assets/generated_images/Admin_panel_dashboard_mockup_8b37d6f5.png';
import mobileMockup from '@assets/generated_images/Mobile_app_mockup_f918fb09.png';

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [email, setEmail] = useState('');

  const handleDemoRequest = () => {
    console.log('Demo request triggered');
    alert('Thank you for your interest! Our team will contact you shortly.');
  };

  const handleNewsletterSignup = (e) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
    alert('Thank you for subscribing!');
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-primary shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Briefcase className="h-8 w-8 text-white" data-testid="logo-icon" />
              <span className="ml-2 text-xl font-bold text-white" data-testid="text-brand-name">OilGas Jobs</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#product" className="text-white hover:text-white/80 transition" data-testid="link-product">Product</a>
              <a href="#services" className="text-white hover:text-white/80 transition" data-testid="link-services">Services</a>
              <a href="#how-it-works" className="text-white hover:text-white/80 transition" data-testid="link-how-it-works">How It Works</a>
              <a href="#contact" className="text-white hover:text-white/80 transition" data-testid="link-contact">Contact</a>
              <button 
                onClick={handleDemoRequest}
                className="bg-orange text-white px-6 py-2 rounded-lg font-semibold hover-elevate active-elevate-2" 
                data-testid="button-request-demo"
              >
                Request Demo
              </button>
            </div>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white"
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-primary border-t border-primary-foreground/10" data-testid="menu-mobile">
            <div className="px-4 py-3 space-y-3">
              <a href="#product" className="block text-white py-2" data-testid="link-mobile-product">Product</a>
              <a href="#services" className="block text-white py-2" data-testid="link-mobile-services">Services</a>
              <a href="#how-it-works" className="block text-white py-2" data-testid="link-mobile-how-it-works">How It Works</a>
              <a href="#contact" className="block text-white py-2" data-testid="link-mobile-contact">Contact</a>
              <button 
                onClick={handleDemoRequest}
                className="w-full bg-orange text-white px-6 py-2 rounded-lg font-semibold hover-elevate active-elevate-2" 
                data-testid="button-mobile-request-demo"
              >
                Request Demo
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center" data-testid="section-hero">
        <div className="absolute inset-0 z-0">
          <img src={heroImage} alt="Oil and Gas Industry" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <div className="inline-block mb-6">
              <span className="bg-orange text-white px-4 py-2 rounded-full text-sm font-semibold" data-testid="badge-trusted">
                Trusted by Leading Oil & Gas Companies in Southern Africa
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight" data-testid="text-hero-title">
              Connect Top Talent with Premier Oil & Gas Opportunities
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed" data-testid="text-hero-subtitle">
              The leading job platform for Angola and South Africa's energy sector. Streamline your hiring with our powerful admin panel and mobile app.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={handleDemoRequest}
                className="bg-orange text-white px-8 py-4 rounded-lg font-semibold text-lg hover-elevate active-elevate-2 flex items-center justify-center gap-2" 
                data-testid="button-hero-cta-primary"
              >
                Request Demo <ChevronRight className="h-5 w-5" />
              </button>
              <a 
                href="#product"
                className="bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 px-8 py-4 rounded-lg font-semibold text-lg hover-elevate active-elevate-2 flex items-center justify-center" 
                data-testid="button-hero-cta-secondary"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary py-16" data-testid="section-stats">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center" data-testid="stat-jobs">
              <div className="text-4xl font-bold text-white mb-2">5,000+</div>
              <div className="text-white/80">Jobs Posted</div>
            </div>
            <div className="text-center" data-testid="stat-users">
              <div className="text-4xl font-bold text-white mb-2">50,000+</div>
              <div className="text-white/80">Active Users</div>
            </div>
            <div className="text-center" data-testid="stat-companies">
              <div className="text-4xl font-bold text-white mb-2">200+</div>
              <div className="text-white/80">Partner Companies</div>
            </div>
            <div className="text-center" data-testid="stat-success">
              <div className="text-4xl font-bold text-white mb-2">95%</div>
              <div className="text-white/80">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section id="product" className="py-20 bg-background" data-testid="section-product">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="text-product-title">Powerful Platform, Simple Solution</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-product-subtitle">
              Our comprehensive job platform combines an intuitive admin panel for employers with a seamless mobile app for job seekers
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-20">
            {/* Admin Panel */}
            <div className="space-y-6" data-testid="product-admin">
              <div className="bg-card rounded-xl p-6 shadow-lg">
                <img src={adminMockup} alt="Admin Panel" className="w-full rounded-lg mb-6" />
                <div className="flex items-center gap-3 mb-4">
                  <Monitor className="h-8 w-8 text-primary" />
                  <h3 className="text-2xl font-bold text-foreground">Admin Panel</h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  Powerful dashboard for employers to manage job postings, review applications, and track hiring metrics
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3" data-testid="feature-admin-1">
                    <CheckCircle className="h-5 w-5 text-green mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">Post and manage job listings with ease</span>
                  </li>
                  <li className="flex items-start gap-3" data-testid="feature-admin-2">
                    <CheckCircle className="h-5 w-5 text-green mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">Review applicants with advanced filtering</span>
                  </li>
                  <li className="flex items-start gap-3" data-testid="feature-admin-3">
                    <CheckCircle className="h-5 w-5 text-green mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">Track recruitment analytics in real-time</span>
                  </li>
                  <li className="flex items-start gap-3" data-testid="feature-admin-4">
                    <CheckCircle className="h-5 w-5 text-green mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">Collaborate with your hiring team</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Mobile App */}
            <div className="space-y-6" data-testid="product-mobile">
              <div className="bg-card rounded-xl p-6 shadow-lg">
                <div className="flex justify-center mb-6">
                  <img src={mobileMockup} alt="Mobile App" className="h-96 object-contain rounded-lg" />
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <Smartphone className="h-8 w-8 text-primary" />
                  <h3 className="text-2xl font-bold text-foreground">Mobile App</h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  Intuitive mobile experience for job seekers to discover and apply for opportunities on the go
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3" data-testid="feature-mobile-1">
                    <CheckCircle className="h-5 w-5 text-green mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">Browse thousands of job opportunities</span>
                  </li>
                  <li className="flex items-start gap-3" data-testid="feature-mobile-2">
                    <CheckCircle className="h-5 w-5 text-green mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">Apply with one-tap using saved profiles</span>
                  </li>
                  <li className="flex items-start gap-3" data-testid="feature-mobile-3">
                    <CheckCircle className="h-5 w-5 text-green mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">Get instant notifications for new matches</span>
                  </li>
                  <li className="flex items-start gap-3" data-testid="feature-mobile-4">
                    <CheckCircle className="h-5 w-5 text-green mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">Track application status in real-time</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-card" data-testid="section-services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="text-services-title">Comprehensive Oil & Gas Recruitment Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-services-subtitle">
              Specialized solutions for the energy sector across Angola and South Africa
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-background rounded-xl p-8 shadow-md hover-elevate" data-testid="service-recruitment">
              <div className="bg-primary/10 rounded-lg w-16 h-16 flex items-center justify-center mb-6">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Talent Recruitment</h3>
              <p className="text-muted-foreground">
                Connect with qualified professionals across all levels - from field operators to senior management in the Oil & Gas sector.
              </p>
            </div>

            <div className="bg-background rounded-xl p-8 shadow-md hover-elevate" data-testid="service-management">
              <div className="bg-primary/10 rounded-lg w-16 h-16 flex items-center justify-center mb-6">
                <BarChart3 className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Workforce Management</h3>
              <p className="text-muted-foreground">
                Streamline your hiring process with advanced tools for workforce planning, scheduling, and resource allocation.
              </p>
            </div>

            <div className="bg-background rounded-xl p-8 shadow-md hover-elevate" data-testid="service-compliance">
              <div className="bg-primary/10 rounded-lg w-16 h-16 flex items-center justify-center mb-6">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Industry Compliance</h3>
              <p className="text-muted-foreground">
                Ensure all candidates meet strict industry safety standards, certifications, and regulatory requirements.
              </p>
            </div>

            <div className="bg-background rounded-xl p-8 shadow-md hover-elevate" data-testid="service-regional">
              <div className="bg-primary/10 rounded-lg w-16 h-16 flex items-center justify-center mb-6">
                <Globe className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Regional Expertise</h3>
              <p className="text-muted-foreground">
                Deep understanding of Angola and South African markets with local language support and regional compliance knowledge.
              </p>
            </div>

            <div className="bg-background rounded-xl p-8 shadow-md hover-elevate" data-testid="service-consulting">
              <div className="bg-primary/10 rounded-lg w-16 h-16 flex items-center justify-center mb-6">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">HR Consulting</h3>
              <p className="text-muted-foreground">
                Expert guidance on recruitment strategy, employer branding, and talent retention for Oil & Gas companies.
              </p>
            </div>

            <div className="bg-background rounded-xl p-8 shadow-md hover-elevate" data-testid="service-analytics">
              <div className="bg-primary/10 rounded-lg w-16 h-16 flex items-center justify-center mb-6">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Data Analytics</h3>
              <p className="text-muted-foreground">
                Powerful insights into hiring trends, candidate quality, and recruitment ROI to optimize your talent acquisition.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-background" data-testid="section-how-it-works">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4" data-testid="text-how-it-works-title">How It Works</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-how-it-works-subtitle">
              Simple, efficient process for both employers and job seekers
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* For Employers */}
            <div data-testid="flow-employers">
              <h3 className="text-2xl font-bold text-foreground mb-8 text-center">For Employers</h3>
              <div className="space-y-6">
                <div className="flex gap-4" data-testid="step-employer-1">
                  <div className="flex-shrink-0 w-12 h-12 bg-orange text-white rounded-full flex items-center justify-center font-bold text-lg">
                    1
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">Post Your Job</h4>
                    <p className="text-muted-foreground">Create detailed job listings through our intuitive admin panel with custom requirements and descriptions.</p>
                  </div>
                </div>

                <div className="flex gap-4" data-testid="step-employer-2">
                  <div className="flex-shrink-0 w-12 h-12 bg-orange text-white rounded-full flex items-center justify-center font-bold text-lg">
                    2
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">Review Applications</h4>
                    <p className="text-muted-foreground">Filter and review qualified candidates with advanced search and matching algorithms.</p>
                  </div>
                </div>

                <div className="flex gap-4" data-testid="step-employer-3">
                  <div className="flex-shrink-0 w-12 h-12 bg-orange text-white rounded-full flex items-center justify-center font-bold text-lg">
                    3
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">Hire Top Talent</h4>
                    <p className="text-muted-foreground">Connect with candidates, schedule interviews, and onboard your new hires seamlessly.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* For Job Seekers */}
            <div data-testid="flow-job-seekers">
              <h3 className="text-2xl font-bold text-foreground mb-8 text-center">For Job Seekers</h3>
              <div className="space-y-6">
                <div className="flex gap-4" data-testid="step-seeker-1">
                  <div className="flex-shrink-0 w-12 h-12 bg-green text-white rounded-full flex items-center justify-center font-bold text-lg">
                    1
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">Browse Jobs</h4>
                    <p className="text-muted-foreground">Explore thousands of Oil & Gas opportunities tailored to your skills and experience level.</p>
                  </div>
                </div>

                <div className="flex gap-4" data-testid="step-seeker-2">
                  <div className="flex-shrink-0 w-12 h-12 bg-green text-white rounded-full flex items-center justify-center font-bold text-lg">
                    2
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">Apply Instantly</h4>
                    <p className="text-muted-foreground">Submit applications with one tap using your saved profile and documents on our mobile app.</p>
                  </div>
                </div>

                <div className="flex gap-4" data-testid="step-seeker-3">
                  <div className="flex-shrink-0 w-12 h-12 bg-green text-white rounded-full flex items-center justify-center font-bold text-lg">
                    3
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">Get Hired</h4>
                    <p className="text-muted-foreground">Track your applications, receive interview invites, and start your new career in the energy sector.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Presence */}
      <section className="py-20 bg-primary" data-testid="section-location">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4" data-testid="text-location-title">Our Presence in Southern Africa</h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto" data-testid="text-location-subtitle">
              Serving the Oil & Gas industry across Angola and South Africa
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8" data-testid="location-angola">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="h-8 w-8 text-orange" />
                <h3 className="text-2xl font-bold text-white">Angola Office</h3>
              </div>
              <p className="text-white/80 mb-4">
                Luanda, Angola<br />
                Serving major oil fields and offshore operations
              </p>
              <div className="text-orange font-semibold">+244 XXX XXX XXX</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8" data-testid="location-south-africa">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="h-8 w-8 text-orange" />
                <h3 className="text-2xl font-bold text-white">South Africa Office</h3>
              </div>
              <p className="text-white/80 mb-4">
                Cape Town, South Africa<br />
                Supporting regional energy sector growth
              </p>
              <div className="text-orange font-semibold">+27 XX XXX XXXX</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-primary via-primary to-primary/90" data-testid="section-cta">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" data-testid="text-cta-title">
            Ready to Transform Your Hiring Process?
          </h2>
          <p className="text-xl text-white/90 mb-8" data-testid="text-cta-subtitle">
            Join hundreds of Oil & Gas companies already using our platform to find top talent
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button 
              onClick={handleDemoRequest}
              className="bg-orange text-white px-8 py-4 rounded-lg font-semibold text-lg hover-elevate active-elevate-2" 
              data-testid="button-cta-demo"
            >
              Request a Demo
            </button>
            <a 
              href="mailto:contact@oilgasjobs.com"
              className="bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 px-8 py-4 rounded-lg font-semibold text-lg hover-elevate active-elevate-2" 
              data-testid="button-cta-contact"
            >
              Contact Sales
            </a>
          </div>

          {/* Newsletter */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-white mb-4" data-testid="text-newsletter-title">Stay Updated</h3>
            <p className="text-white/80 mb-6">Get the latest industry insights and platform updates</p>
            <form onSubmit={handleNewsletterSignup} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-orange"
                data-testid="input-newsletter-email"
              />
              <button 
                type="submit"
                className="bg-orange text-white px-8 py-3 rounded-lg font-semibold hover-elevate active-elevate-2" 
                data-testid="button-newsletter-submit"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary/95 border-t border-white/10 py-12" data-testid="footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-5 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <Briefcase className="h-8 w-8 text-white" />
                <span className="ml-2 text-xl font-bold text-white">OilGas Jobs</span>
              </div>
              <p className="text-white/70 mb-4">
                The premier job platform connecting Oil & Gas talent across Angola and South Africa
              </p>
              <div className="text-white/60 text-sm">
                © 2024 OilGas Jobs. All rights reserved.
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-white/70 hover:text-white transition" data-testid="link-about">About Us</a></li>
                <li><a href="#" className="text-white/70 hover:text-white transition" data-testid="link-careers">Careers</a></li>
                <li><a href="#" className="text-white/70 hover:text-white transition" data-testid="link-press">Press</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Products</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-white/70 hover:text-white transition" data-testid="link-admin-panel">Admin Panel</a></li>
                <li><a href="#" className="text-white/70 hover:text-white transition" data-testid="link-mobile-app">Mobile App</a></li>
                <li><a href="#" className="text-white/70 hover:text-white transition" data-testid="link-pricing">Pricing</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-white/70 hover:text-white transition" data-testid="link-privacy">Privacy Policy</a></li>
                <li><a href="#" className="text-white/70 hover:text-white transition" data-testid="link-terms">Terms of Service</a></li>
                <li><a href="#" className="text-white/70 hover:text-white transition" data-testid="link-compliance">Compliance</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
