import React, { useState } from 'react';
import { 
  Shirt, 
  Car, 
  Sparkles, 
  Footprints, 
  CheckCircle, 
  Clock, 
  Shield, 
  Smartphone, 
  ChevronDown, 
  ArrowRight,
  Menu,
  X,
  Leaf,
  BarChart3,
  Users,
  AlertCircle,
  MapPin,
  Zap,
  Layers,
  Download,
  Moon,
  Sun,
  Award,
  Briefcase,
  Heart,
  Linkedin,
  Twitter,
  Instagram,
  Facebook
} from 'lucide-react';

// ServiGo Landing Page - Latest deployment: 2025-12-18


// --- LOGO COMPONENT ---
const Logo = ({ className = "", textClassName = "text-gray-900", animated = false, textSize = "text-4xl md:text-5xl" }) => {
  return (
    <div className={`flex items-center justify-center h-full ${animated ? 'logo-animated' : ''} ${className}`}>
      <img
        src="/servigo-logo.png"
        alt="ServiGo"
        className="h-full w-auto object-contain object-center px-1"
      />
    </div>
  );
};




// Service Data with Subcategories
const servicesData = [
  {
    id: 'laundry',
    title: 'Laundry & Dry Cleaning',
    icon: <Shirt size={32} />,
    color: 'blue',
    status: 'active',
    features: ['48hr Turnaround', 'Quality Checked', 'Collection & Delivery'],
    description: 'From your daily wear to your most delicate fabrics, we handle it all with professional care. Unlike basic marketplaces, every item goes through our standardized quality check before return.',
    subcategories: [
      { name: 'Wash & Fold', desc: 'Everyday clothes washed, dried, and neatly folded.' },
      { name: 'Dry Cleaning', desc: 'Special care for suits, dresses, and delicate fabrics.' },
      { name: 'Wash & Iron', desc: 'Laundered and pressed for a crisp, professional finish.' },
      { name: 'Iron Only', desc: 'You wash, we press. Perfect for work shirts.' },
      { name: 'Duvets & Bulky Items', desc: 'Professional cleaning for large bedding and curtains.' }
    ]
  },
  {
    id: 'carwash',
    title: 'Mobile Car Wash',
    icon: <Car size={32} />,
    color: 'sky',
    status: 'active',
    features: ['Water-saving Tech', 'Trained Specialists', 'At Home or Office'],
    description: 'We bring the car wash to you. Our specialists use standardized, water-less techniques that leave your car shining without the mess. A consistent, premium finish every time.',
    subcategories: [
      { name: 'Exterior Valet', desc: 'Hand wash, wax, and tyre shine.' },
      { name: 'Interior Valet', desc: 'Vacuuming, dashboard polish, and upholstery cleaning.' },
      { name: 'Full Valet', desc: 'Complete inside and out detailing for a showroom finish.' }
    ]
  },
  {
    id: 'cleaning',
    title: 'Home & Office Cleaning',
    icon: <Sparkles size={32} />,
    color: 'purple',
    status: 'coming-soon',
    features: ['Vetted Pros', 'Service Guarantee', 'Standardized Checklist'],
    description: 'Not just a cleaner, but a professional service. Our teams follow a strict 50-point checklist to ensure your home or office meets the ServiGo standard every single time.',
    subcategories: [
      { name: 'Regular Domestic', desc: 'Weekly or bi-weekly maintenance cleaning.' },
      { name: 'Spring Deep Clean', desc: 'Thorough top-to-bottom refresh.' },
      { name: 'End of Tenancy', desc: 'Guaranteed pass for checkout reports.' },
      { name: 'Window Cleaning', desc: 'Streak-free external and internal glass cleaning.' },
      { name: 'Patio & Driveway', desc: 'Pressure washing to remove grime and moss.' },
      { name: 'Bin Wash Service', desc: 'Sanitising and deodorising wheelie bins.' },
      { name: 'Commercial & Office', desc: 'Reliable cleaning for business spaces.' },
      { name: 'Holiday Rental', desc: 'Turnover service for Airbnb and guest houses.' }
    ]
  },
  {
    id: 'shoes',
    title: 'Shoe Cleaning',
    icon: <Footprints size={32} />,
    color: 'orange',
    status: 'coming-soon',
    features: ['Sneaker Spa', 'Leather Care', 'Restoration Experts'],
    description: 'Don\'t throw them away. Our restoration experts revive your favourite kicks and formal shoes to look brand new using professional-grade equipment and techniques.',
    subcategories: [
      { name: 'Core Sneaker Clean', desc: 'Deep clean for upper, midsole, and laces.' },
      { name: 'Trainer Restoration', desc: 'Repainting, un-yellowing soles, and minor repairs.' },
      { name: 'Add-ons', desc: 'Waterproofing protection and lace replacement.' }
    ]
  }
];

const ServiGoLanding = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Defaulting to Dark Mode as requested
  const [darkMode, setDarkMode] = useState(true);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  // Toggle Dark Mode
  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`font-sans transition-colors duration-300 ${darkMode ? 'dark bg-gray-950 text-gray-100' : 'bg-white text-gray-800'}`}>
      
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${darkMode ? 'bg-black/30 border-b border-white/15 backdrop-blur-xl shadow-lg shadow-black/5' : 'bg-white/25 border-b border-white/40 backdrop-blur-xl shadow-lg shadow-black/5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center">
          <div className="flex justify-between items-center w-full h-full">
            
            {/* Logo Section */}
            <Logo textClassName={darkMode ? 'text-white' : 'text-gray-900'} className="h-11 origin-left" animated={true} />
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-4">
              <button onClick={() => scrollToSection('services')} className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition duration-300 hover:scale-105 ${darkMode ? 'text-gray-200 hover:bg-white/10 hover:text-white' : 'text-gray-700 hover:bg-black/5 hover:text-gray-900'}`}>
                Services
              </button>
              <button onClick={() => scrollToSection('about')} className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition duration-300 hover:scale-105 ${darkMode ? 'text-gray-200 hover:bg-white/10 hover:text-white' : 'text-gray-700 hover:bg-black/5 hover:text-gray-900'}`}>
                About Us
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition duration-300 hover:scale-105 ${darkMode ? 'text-gray-200 hover:bg-white/10 hover:text-white' : 'text-gray-700 hover:bg-black/5 hover:text-gray-900'}`}>
                How it Works
              </button>
              
              {/* Divider */}
              <div className={`w-px h-5 ${darkMode ? 'bg-white/20' : 'bg-black/10'}`}></div>
              
              {/* Theme Toggle */}
              <button onClick={toggleTheme} className={`p-2 rounded-full transition duration-300 hover:scale-110 ${darkMode ? 'bg-white/10 text-yellow-300 hover:bg-white/15' : 'bg-black/5 text-amber-600 hover:bg-black/10'}`}>
                {darkMode ? <Sun size={16} /> : <Moon size={16} />}
              </button>

              {/* Partner Button - CTA with intelligent coloring */}
              <button 
                onClick={() => scrollToSection('partner')} 
                className={`px-5 py-2 rounded-full text-xs font-bold tracking-wide transition transform hover:scale-105 shadow-lg duration-300 ${
                  darkMode 
                    ? 'bg-white text-gray-950 hover:bg-white/90 hover:shadow-white/20' 
                    : 'bg-gray-950 text-white hover:bg-gray-900 hover:shadow-gray-950/20'
                }`}
              >
                Become a Partner
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-3">
              <button onClick={toggleTheme} className={`p-2 rounded-full transition ${darkMode ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={`p-2 rounded-lg transition ${darkMode ? 'bg-gray-800 text-white hover:bg-gray-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className={`md:hidden border-t backdrop-blur-lg p-4 space-y-3 shadow-lg animation-fadeIn ${darkMode ? 'bg-black/60 border-gray-800' : 'bg-white/60 border-gray-200'}`}>
            <button onClick={() => { scrollToSection('services'); setIsMenuOpen(false); }} className={`block w-full text-left px-4 py-2.5 rounded-lg font-medium transition ${darkMode ? 'text-gray-200 hover:bg-emerald-500/20 hover:text-emerald-400' : 'text-gray-600 hover:bg-emerald-500/20 hover:text-emerald-600'}`}>
              Services
            </button>
            <button onClick={() => { scrollToSection('about'); setIsMenuOpen(false); }} className={`block w-full text-left px-4 py-2.5 rounded-lg font-medium transition ${darkMode ? 'text-gray-200 hover:bg-emerald-500/20 hover:text-emerald-400' : 'text-gray-600 hover:bg-emerald-500/20 hover:text-emerald-600'}`}>
              About Us
            </button>
            <button onClick={() => { scrollToSection('how-it-works'); setIsMenuOpen(false); }} className={`block w-full text-left px-4 py-2.5 rounded-lg font-medium transition ${darkMode ? 'text-gray-200 hover:bg-emerald-500/20 hover:text-emerald-400' : 'text-gray-600 hover:bg-emerald-500/20 hover:text-emerald-600'}`}>
              How it Works
            </button>
            <div className={`w-full h-px my-2 ${darkMode ? 'bg-gray-700' : 'bg-gray-300'}`}></div>
            <button onClick={() => { scrollToSection('partner'); setIsMenuOpen(false); }} className="block w-full text-left px-4 py-2.5 rounded-lg text-emerald-500 font-bold hover:text-emerald-400">
              Become a Partner
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          <div className={`absolute inset-0 ${darkMode ? 'bg-gray-950/85' : 'bg-white/85'}`}></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 border ${darkMode ? 'bg-emerald-900/30 text-emerald-400 border-emerald-500/30 backdrop-blur-sm' : 'bg-emerald-100 text-emerald-700 border-emerald-200'}`}>
              <Award size={16} />
              <span>Premium Managed Services</span>
            </div>
            
            <h1 className={`text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Life Made Easier, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Responsibly.</span>
            </h1>
            
            <p className={`text-xl md:text-2xl mb-12 max-w-2xl leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Experience the UK's first unified platform for essential services. We don't just connect you; we ensure quality through our managed network of verified professionals.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5">
              <button 
                onClick={() => scrollToSection('services')}
                className={`px-8 py-4 rounded-xl font-bold text-lg transition flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20 hover:scale-105 ${darkMode ? 'bg-emerald-600 text-white hover:bg-emerald-500' : 'bg-emerald-600 text-white hover:bg-emerald-700'}`}
              >
                Explore Services <ChevronDown size={20} />
              </button>
              <button 
                onClick={() => scrollToSection('partner')}
                className={`px-8 py-4 rounded-xl font-bold text-lg border transition shadow-lg flex items-center justify-center gap-2 hover:scale-105 ${darkMode ? 'bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20' : 'bg-white text-gray-900 border-gray-200 hover:bg-gray-50'}`}
              >
                Partner With Us <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={`py-24 transition-colors duration-300 ${darkMode ? 'bg-gray-950' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className={`text-3xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Our Services</h2>
            <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Explore our comprehensive range of services below.</p>
          </div>

          <div className="space-y-32">
            {servicesData.map((service, index) => (
              <div key={service.id} className={`flex flex-col lg:flex-row gap-12 items-start ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                
                {/* Left Side: Info & CTA */}
                <div className="flex-1 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-2xl ${darkMode ? 'bg-gray-800 text-emerald-400' : `bg-${service.color}-100 text-${service.color}-600`}`}>
                      {service.icon}
                    </div>
                    <div>
                      <h3 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{service.title}</h3>
                      {service.status === 'coming-soon' ? (
                        <span className="inline-block mt-1 px-3 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-bold uppercase tracking-wider rounded-full">Coming Soon - Join Waitlist</span>
                      ) : (
                        <span className="inline-block mt-1 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-bold uppercase tracking-wider rounded-full">Active in Pilot</span>
                      )}
                    </div>
                  </div>

                  <p className={`text-lg leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {service.description}
                  </p>

                  <div className="flex flex-wrap gap-3">
                    {service.features.map((feature, idx) => (
                      <span key={idx} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium ${darkMode ? 'bg-gray-900 text-emerald-400 border border-gray-800' : 'bg-gray-100 text-gray-700'}`}>
                        <CheckCircle size={14} /> {feature}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4">
                    <button 
                      onClick={() => scrollToSection('download')}
                      className={`px-8 py-3 rounded-xl font-bold transition flex items-center gap-2 transform hover:scale-105 ${
                        service.status === 'active' 
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-500/20' 
                          : 'bg-amber-600 text-white hover:bg-amber-700 shadow-lg shadow-amber-500/20'
                      }`}
                    >
                      {service.status === 'active' ? 'Book Now via App' : 'Join Waitlist via App'} <ArrowRight size={18} />
                    </button>
                    <p className={`mt-2 text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                      *Takes you to app download
                    </p>
                  </div>
                </div>

                {/* Right Side: Subcategories Grid */}
                <div className={`flex-1 w-full rounded-3xl p-8 border ${darkMode ? 'bg-gray-900/50 border-gray-800' : 'bg-gray-50 border-gray-100'}`}>
                  <h4 className={`text-sm font-bold uppercase tracking-wider mb-6 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>Available Services</h4>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {service.subcategories.map((sub, idx) => (
                      <div key={idx} className={`p-4 rounded-xl transition hover:scale-[1.02] ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white shadow-sm hover:shadow-md'}`}>
                        <div className={`font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{sub.name}</div>
                        <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{sub.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Solution Section - With Image */}
      <section id="solution" className={`py-20 text-white ${darkMode ? 'bg-black' : 'bg-emerald-900'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-emerald-400 font-bold tracking-wider uppercase text-sm mb-2 block">Our Standard</span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">More Than Just a Marketplace</h2>
              <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                Traditional apps just connect you to a stranger and hope for the best. 
                <span className="text-white font-bold"> ServiGo is different.</span> We are a managed platform where every provider is part of a professional team, following strict protocols.
              </p>
              
              <ul className="space-y-6">
                {[
                  { title: "Unified Quality Control", desc: "We don't rely on star ratings alone. We perform regular audits and standardized training.", icon: <Award size={20} /> },
                  { title: "Managed Logistics", desc: "We control the schedule and route, ensuring providers arrive on time, every time.", icon: <MapPin size={20} /> },
                  { title: "One Account, All Services", desc: "No need to juggle multiple apps or vetted strangers. One trusted source for everything.", icon: <Layers size={20} /> }
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-4">
                    <div className={`mt-1 p-2 rounded-lg text-emerald-400 ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-emerald-800'}`}>{item.icon}</div>
                    <div>
                      <h4 className="font-bold text-lg">{item.title}</h4>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Updated Image Section */}
            <div className="relative">
              <div className={`relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] flex items-center justify-center ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-emerald-600 to-teal-600'}`}>
                <img 
                  src="image1.png"
                  alt="ServiGo Standard" 
                  className="w-[95%] h-[95%] object-cover rounded-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent flex flex-col justify-end p-8">
                  <h3 className="text-2xl font-bold text-white">ServiGo Standard</h3>
                  <p className="text-emerald-100 text-sm">Quality • Trust • Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: About Us Section */}
      <section id="about" className={`py-24 transition-colors duration-300 ${darkMode ? 'bg-gray-950' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative">
               <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5]">
                  <img 
                    src="https://images.unsplash.com/photo-1513682121497-80211f36a7d3?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                    alt="The ServiGo Team" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
               </div>
               {/* Floating Badge */}
               <div className={`absolute -bottom-6 -right-6 p-6 rounded-2xl shadow-xl ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                  <div className="flex items-center gap-3 mb-1">
                    <Heart className="text-red-500 fill-red-500" size={24} />
                    <span className={`font-bold text-2xl ${darkMode ? 'text-white' : 'text-gray-900'}`}>100%</span>
                  </div>
                  <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Commitment to Trust</p>
               </div>
            </div>
            
            <div className="order-1 md:order-2">
              <span className="text-emerald-500 font-bold tracking-wider uppercase text-sm mb-2 block">About Us</span>
              <h2 className={`text-4xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Building the Future of Urban Living</h2>
              <div className={`space-y-6 text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                <p>
                  ServiGo started from a simple observation: people across the UK, especially students, working professionals, families and older adults, were struggling with the same daily problems. Laundry took too long, cleaners were inconsistent, car wash queues were endless, and niche services like shoe cleaning were almost impossible to find or trust.
                </p>
                <p>
                  Despite living in a digital age, everyday chores were still manual, fragmented and time consuming. We experienced these frustrations first-hand. That’s when we asked: “What if there was one platform that could take care of everything?” This idea became ServiGo—a unified service brand built on efficiency, trust, and predictable quality.
                </p>
                <p>
                  ServiGo is built for people who want more time for life and less time managing chores. By bringing essential services under one roof and using technology to make them reliable, transparent and efficient, ServiGo represents the next step in how the UK experiences everyday services.
                </p>
                <p>
                  We started this journey by solving our own frustrations. Today, ServiGo is shaping a smarter, easier and more responsible future—one doorstep service for everyday life.
                </p>
              </div>
              <div className="mt-8 flex gap-4">
                 <button onClick={() => scrollToSection('services')} className="text-emerald-500 font-bold hover:text-emerald-400 flex items-center gap-2">
                    View Our Services <ArrowRight size={20} />
                 </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className={`py-20 transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-3xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Key Benefits</h2>
            <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Why switching to ServiGo makes sense.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { title: "Save Time", desc: "Reclaim hours every week. We handle the chores while you focus on life.", icon: <Clock size={28} />, color: "emerald" },
              { title: "Professional Team", desc: "Not random gig workers. Dedicated, trained teams following our strict SOPs.", icon: <Briefcase size={28} />, color: "blue" },
              { title: "Real-Time Tracking", desc: "Know exactly when your laundry is picked up or when the car wash is done.", icon: <BarChart3 size={28} />, color: "purple" },
              { title: "Eco-Friendly", desc: "We prioritize sustainable practices and water-saving technologies.", icon: <Leaf size={28} />, color: "green" }
            ].map((benefit, idx) => (
              <div key={idx} className={`text-center p-6 rounded-xl transition border ${darkMode ? 'bg-gray-950 border-gray-800 hover:bg-gray-800' : 'bg-white hover:bg-gray-50 border-transparent hover:border-gray-100 shadow-sm'}`}>
                <div className={`w-14 h-14 mx-auto rounded-full flex items-center justify-center mb-4 ${darkMode ? 'bg-gray-800 text-emerald-400' : `bg-${benefit.color}-100 text-${benefit.color}-600`}`}>
                  {benefit.icon}
                </div>
                <h4 className={`font-bold mb-2 text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>{benefit.title}</h4>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className={`py-24 overflow-hidden transition-colors duration-300 ${darkMode ? 'bg-black' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-3xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>How It Works</h2>
            <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Complete your service booking in 4 simple steps.</p>
          </div>
          
          <div className="relative">
            {/* Connecting line */}
            <div className={`hidden md:block absolute top-1/2 left-0 w-full h-1 -z-10 -translate-y-1/2 ${darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}></div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Choose Service", sub: "Select Service" },
                { step: "02", title: "Book Slot", sub: "Schedule" },
                { step: "03", title: "Track Service", sub: "Track Status" },
                { step: "04", title: "Relax & Rate", sub: "Rate & Pay" }
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <div className={`w-56 h-[400px] border-8 rounded-[3rem] relative shadow-2xl flex items-center justify-center mb-6 overflow-hidden ${darkMode ? 'border-gray-800 bg-gray-900' : 'border-gray-800 bg-white'}`}>
                    <div className="absolute top-0 w-24 h-6 bg-gray-800 rounded-b-xl z-20"></div>
                    <div className={`w-full h-full flex flex-col items-center justify-center p-4 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
                       <span className={`font-bold text-4xl mb-2 ${darkMode ? 'text-gray-700' : 'text-gray-300'}`}>{item.step}</span>
                       <span className={`font-medium text-xs text-center uppercase tracking-widest ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{item.sub}</span>
                    </div>
                  </div>
                  <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>{item.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* App Download CTA */}
      <section id="download" className={`py-20 transition-colors duration-300 ${darkMode ? 'bg-emerald-900' : 'bg-emerald-600'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to simplify your life?</h2>
          <p className="text-emerald-100 text-lg mb-10 max-w-2xl mx-auto">
            Download the ServiGo app today and experience the future of home services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* Store Buttons */}
            {['App Store', 'Google Play'].map((store, idx) => (
              <button key={idx} className={`flex items-center justify-center gap-3 px-6 py-3 rounded-xl transition shadow-lg w-full sm:w-auto ${darkMode ? 'bg-black hover:bg-gray-900' : 'bg-black hover:bg-gray-900'}`}>
                <div className="w-8 h-8 flex items-center justify-center">
                   <Download className="w-6 h-6"/>
                </div>
                <div className="text-left">
                  <div className="text-[10px] leading-none uppercase">Download on the</div>
                  <div className="text-lg font-bold font-sans leading-none mt-1">{store}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Section - With Image */}
      <section id="partner" className="py-24 bg-gray-950 text-white relative overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0 opacity-20">
           <img 
            src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2832&auto=format&fit=crop" 
            alt="Business Partner" 
            className="w-full h-full object-cover"
           />
           <div className="absolute inset-0 bg-gray-950/80"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <span className="text-emerald-400 font-bold tracking-wider uppercase text-sm mb-2 block">For Business Owners</span>
              <h2 className="text-4xl font-bold mb-6">Join the ServiGo Professional Network</h2>
              <p className="text-xl text-gray-300 mb-8">
                We aren't looking for gig workers. We are building a fleet of professional service partners. Join the unified platform that values quality over quantity.
              </p>
              
              <div className="space-y-6 mb-8">
                {[
                  { title: "Stable Revenue", desc: "Forget bidding wars. Get consistent, high-value bookings sent directly to your dashboard.", icon: <BarChart3 size={20} /> },
                  { title: "Optimized Logistics", desc: "Our AI creates dense routes to minimize your travel time and maximize your billable hours.", icon: <Smartphone size={20} /> },
                  { title: "Professional Support", desc: "We handle the marketing, payments, and customer support. You focus on the service.", icon: <Shield size={20} /> }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="bg-gray-800/80 backdrop-blur-sm p-2 rounded-lg text-emerald-400">{item.icon}</div>
                    <div>
                      <h4 className="font-bold text-lg">{item.title}</h4>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Partner Form */}
            <div className={`p-8 rounded-2xl shadow-2xl ${darkMode ? 'bg-gray-900 border border-gray-800' : 'bg-white text-gray-900'}`}>
              <h3 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Join the Pilot Program</h3>
              <p className={`mb-6 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>We are currently accepting partners for Laundry & Car Wash.</p>
              
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>First Name</label>
                    <input type="text" className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-emerald-500 outline-none ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'border-gray-300'}`} placeholder="John" />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Last Name</label>
                    <input type="text" className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-emerald-500 outline-none ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'border-gray-300'}`} placeholder="Doe" />
                  </div>
                </div>
                
                <div>
                  <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Business Name</label>
                  <input type="text" className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-emerald-500 outline-none ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'border-gray-300'}`} placeholder="e.g. Sparkle Laundry Ltd" />
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Service Type</label>
                  <select className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-emerald-500 outline-none ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'border-gray-300'}`}>
                    <option>Laundry & Dry Cleaning</option>
                    <option>Mobile Car Wash</option>
                    <option>Other (Waitlist)</option>
                  </select>
                </div>

                <div>
                  <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Email Address</label>
                  <input type="email" className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-emerald-500 outline-none ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'border-gray-300'}`} placeholder="john@business.com" />
                </div>

                <button className="w-full py-3 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 transition shadow-lg shadow-emerald-600/20">
                  Apply for Partnership
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`pt-16 pb-8 border-t transition-colors duration-300 ${darkMode ? 'bg-black border-gray-900' : 'bg-gray-50 border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-16 mb-12">
            {/* Left: Logo & Description */}
            <div className="flex-1">
              <div className="mb-3">
                <img src="/servigo-logo.png" alt="ServiGo" className="h-12 w-auto object-contain" />
              </div>
              <p className={`max-w-xs mb-6 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>Life Made Easier, Responsibly. The all-in-one platform for your essential household needs.</p>
              <div className="flex gap-4">
                 <button className={`p-2 rounded-full transition ${darkMode ? 'bg-gray-900 text-gray-400 hover:text-white hover:bg-gray-800' : 'bg-gray-100 text-gray-500 hover:text-gray-900'}`}>
                    <Instagram size={20} />
                 </button>
                 <button className={`p-2 rounded-full transition ${darkMode ? 'bg-gray-900 text-gray-400 hover:text-white hover:bg-gray-800' : 'bg-gray-100 text-gray-500 hover:text-gray-900'}`}>
                    <Twitter size={20} />
                 </button>
                 <button className={`p-2 rounded-full transition ${darkMode ? 'bg-gray-900 text-gray-400 hover:text-white hover:bg-gray-800' : 'bg-gray-100 text-gray-500 hover:text-gray-900'}`}>
                    <Linkedin size={20} />
                 </button>
                 <button className={`p-2 rounded-full transition ${darkMode ? 'bg-gray-900 text-gray-400 hover:text-white hover:bg-gray-800' : 'bg-gray-100 text-gray-500 hover:text-gray-900'}`}>
                    <Facebook size={20} />
                 </button>
              </div>
            </div>
            {/* Right: Quick Links & Support */}
            <div className="flex-1 grid grid-cols-2 gap-8">
              <div>
                <h4 className={`font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Quick Links</h4>
                <ul className={`space-y-3 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  <li><button onClick={() => scrollToSection('services')} className="hover:text-emerald-500 transition text-left">Our Services</button></li>
                  <li><button onClick={() => scrollToSection('about')} className="hover:text-emerald-500 transition text-left">About Us</button></li>
                  <li><button onClick={() => scrollToSection('how-it-works')} className="hover:text-emerald-500 transition text-left">How it Works</button></li>
                  <li><button onClick={() => scrollToSection('partner')} className="hover:text-emerald-500 transition text-left">Partner with Us</button></li>
                </ul>
              </div>
              <div>
                <h4 className={`font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Support</h4>
                <ul className={`space-y-3 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  <li><button className="hover:text-emerald-500 transition text-left">Help Center</button></li>
                  <li><button className="hover:text-emerald-500 transition text-left">Safety & Trust</button></li>
                  <li><button className="hover:text-emerald-500 transition text-left">Terms of Service</button></li>
                  <li><button className="hover:text-emerald-500 transition text-left">Privacy Policy</button></li>
                </ul>
              </div>
            </div>
          </div>
          <div className={`pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-sm ${darkMode ? 'border-gray-900 text-gray-600' : 'border-gray-200 text-gray-500'}`}>
            <p>&copy; 2024 ServiGo UK Ltd. All rights reserved.</p>
            <p>Designed for London, Manchester, and Birmingham.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ServiGoLanding;