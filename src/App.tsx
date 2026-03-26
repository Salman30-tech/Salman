import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Phone, Mail, MapPin, 
  Wifi, Shield, Coffee, Battery, 
  Clock, User, Check, Instagram, 
  Facebook, Twitter, MessageCircle 
} from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { cn } from './lib/utils';

// Components
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-300 px-6 py-4",
      scrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-blue flex items-center justify-center rounded-lg">
            <span className="text-brand-gold font-serif font-bold text-xl">ILH</span>
          </div>
          <span className={cn(
            "font-serif font-bold text-xl tracking-tight hidden sm:block",
            scrolled ? "text-brand-blue" : "text-brand-blue"
          )}>
            Independent Learning Hub
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-brand-gold",
                location.pathname === link.path ? "text-brand-gold" : "text-brand-blue"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/contact" 
            className="bg-brand-blue text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-brand-blue/90 transition-all shadow-md hover:shadow-lg"
          >
            Book a Seat
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-brand-blue" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl p-6 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-lg font-medium py-2 border-b border-gray-100",
                  location.pathname === link.path ? "text-brand-gold" : "text-brand-blue"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/contact" 
              onClick={() => setIsOpen(false)}
              className="bg-brand-blue text-white text-center py-3 rounded-xl font-medium mt-2"
            >
              Book a Seat
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-brand-blue text-white pt-20 pb-10 px-6">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-1 md:col-span-2">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-10 h-10 bg-white flex items-center justify-center rounded-lg">
            <span className="text-brand-blue font-serif font-bold text-xl">ILH</span>
          </div>
          <span className="font-serif font-bold text-2xl tracking-tight">Independent Learning Hub</span>
        </div>
        <p className="text-gray-400 max-w-md mb-8 leading-relaxed">
          The ultimate destination for serious learners. We provide a premium, silent, and distraction-free environment to help you achieve your academic and professional goals.
        </p>
        <div className="flex gap-4">
          <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-gold transition-colors">
            <Instagram size={20} />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-gold transition-colors">
            <Facebook size={20} />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-gold transition-colors">
            <Twitter size={20} />
          </a>
        </div>
      </div>
      
      <div>
        <h4 className="font-serif text-xl font-bold mb-6 text-brand-gold">Quick Links</h4>
        <ul className="space-y-4 text-gray-400">
          <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
          <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
          <li><Link to="/services" className="hover:text-white transition-colors">Our Facilities</Link></li>
          <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing Plans</Link></li>
          <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="font-serif text-xl font-bold mb-6 text-brand-gold">Our Branches</h4>
        <ul className="space-y-6 text-gray-400">
          <li className="flex items-start gap-3">
            <MapPin size={20} className="text-brand-gold shrink-0 mt-1" />
            <div>
              <p className="font-bold text-white mb-1">Branch 1</p>
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Independent Learning Hub Khasra no 4 and 21/4, Sethi enclave Part-1, Uttam Nagar, Mohan Garden, New Delhi, Delhi 110059")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm hover:text-brand-gold transition-colors"
              >
                Khasra no 4 and 21/4, Sethi enclave Part-1, near by Gd lancer school, Uttam Nagar, Mohan Garden, New Delhi, Delhi 110059
              </a>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <MapPin size={20} className="text-brand-gold shrink-0 mt-1" />
            <div>
              <p className="font-bold text-white mb-1">Branch 2</p>
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Independent Learning Hub P, 220/221, Budh Bazar Rd, Budh Bazar, Block P, Mohan Garden, Razapur Khurd, Delhi, 110059")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm hover:text-brand-gold transition-colors"
              >
                P, 220/221, Budh Bazar Rd, near by mcd school, Budh Bazar, Block P, Mohan Garden, Razapur Khurd, Delhi, 110059
              </a>
            </div>
          </li>
          <li className="flex items-center gap-3">
            <Phone size={20} className="text-brand-gold shrink-0" />
            <a href="https://wa.me/919871112446" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">
              +91 98711 12446
            </a>
          </li>
          <li className="flex items-center gap-3">
            <Mail size={20} className="text-brand-gold shrink-0" />
            <a href="mailto:independentleaninghub@gmail.com" className="hover:text-brand-gold transition-colors">
              independentleaninghub@gmail.com
            </a>
          </li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
      © {new Date().getFullYear()} Independent Learning Hub. All rights reserved.
    </div>
  </footer>
);

const WhatsAppButton = () => (
  <a 
    href="https://wa.me/919871112446" 
    target="_blank" 
    rel="noopener noreferrer"
    className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
  >
    <MessageCircle size={28} fill="currentColor" />
  </a>
);

// Pages
const Home = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=2000" 
            alt="Library background" 
            className="w-full h-full object-cover opacity-10"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
        </div>
        
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1 bg-brand-gold/10 text-brand-gold text-sm font-bold tracking-widest uppercase rounded-full mb-6">
              Premium Self-Study Centre
            </span>
            <h1 className="text-6xl md:text-8xl font-serif font-bold leading-[1.1] mb-8 text-brand-blue">
              Your Focus. <br />
              <span className="text-brand-gold italic">Your Space.</span> <br />
              Your Success.
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-lg">
              A peaceful and distraction-free study environment designed for serious learners. Elevate your preparation at Independent Learning Hub.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="bg-brand-blue text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-brand-blue/90 transition-all shadow-xl hover:shadow-brand-blue/20">
                Book a Seat
              </Link>
              <Link to="/services" className="bg-white border-2 border-brand-blue text-brand-blue px-10 py-4 rounded-full font-bold text-lg hover:bg-brand-blue hover:text-white transition-all">
                Visit Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Designed for Deep Work</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              We've curated every detail to ensure you have the perfect atmosphere for maximum productivity.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Clock />, title: "Long-Hour Access", desc: "Study at your own pace with our flexible 24/7 access options." },
              { icon: <Wifi />, title: "High-Speed WiFi", desc: "Seamless connectivity for all your online research and lectures." },
              { icon: <Shield />, title: "Peaceful Environment", desc: "Strict silence policy to ensure zero distractions during study." },
              { icon: <Battery />, title: "Power Backup", desc: "Uninterrupted power supply so your flow never breaks." },
              { icon: <User />, title: "Individual Desks", desc: "Spacious personal desks with ergonomic chairs for comfort." },
              { icon: <Coffee />, title: "Refreshment Zone", desc: "Dedicated area to recharge with coffee and light snacks." },
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-gray-100"
              >
                <div className="w-14 h-14 bg-brand-gold/10 text-brand-gold flex items-center justify-center rounded-2xl mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">What Our Students Say</h2>
              <p className="text-gray-500 text-lg mb-10">
                Join hundreds of successful aspirants who found their focus at ILH.
              </p>
              <div className="space-y-8">
                {[
                  { name: "Rahul Sharma", role: "UPSC Aspirant", text: "The silence here is therapeutic. I've increased my study hours by 40% since joining." },
                  { name: "Priya Patel", role: "Medical Student", text: "Best study centre in the city. The individual desks and high-speed internet are game changers." },
                ].map((t, i) => (
                  <div key={i} className="bg-brand-blue/5 p-8 rounded-2xl border-l-4 border-brand-gold">
                    <p className="italic text-brand-blue mb-4">"{t.text}"</p>
                    <div>
                      <p className="font-bold">{t.name}</p>
                      <p className="text-sm text-gray-500">{t.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1000" 
                alt="Students studying" 
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -left-8 bg-brand-gold p-8 rounded-3xl shadow-xl hidden md:block">
                <p className="text-white font-serif text-3xl font-bold">500+</p>
                <p className="text-brand-gold-light text-sm font-medium uppercase tracking-wider">Happy Learners</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const About = () => (
  <div className="pt-32 pb-24 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="max-w-3xl mb-20">
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8">Our Story</h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          Independent Learning Hub was born out of a simple observation: most students struggle to find a truly quiet place to study in our bustling cities.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
        <img 
          src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=1000" 
          alt="Our mission" 
          className="rounded-3xl shadow-xl"
          referrerPolicy="no-referrer"
        />
        <div>
          <h2 className="text-4xl font-serif font-bold mb-6 text-brand-gold">Our Mission</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            To empower students and competitive exam aspirants by providing a world-class, distraction-free infrastructure that fosters deep concentration and academic excellence.
          </p>
          <h2 className="text-4xl font-serif font-bold mb-6 text-brand-gold">Our Vision</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            To become India's leading network of self-study centres, recognized for our commitment to student success and premium facilities.
          </p>
        </div>
      </div>

      <div className="bg-brand-blue text-white p-12 md:p-20 rounded-[3rem]">
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-12 text-center">Why Choose Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { title: "Premium Comfort", desc: "Ergonomic chairs and spacious desks designed for long study sessions." },
            { title: "Strategic Location", desc: "Easily accessible via public transport in the heart of the student hub." },
            { title: "Supportive Community", desc: "Surround yourself with like-minded, serious aspirants." },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div className="text-brand-gold text-4xl font-serif font-bold mb-4">0{i+1}</div>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const Services = () => (
  <div className="pt-32 pb-24 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Our Facilities</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Everything you need to stay focused and productive.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {[
          { 
            title: "Individual Study Cabins", 
            desc: "Private, well-lit cabins with ample desk space for books and laptops.",
            img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000"
          },
          { 
            title: "High-Speed Fiber Internet", 
            desc: "Dedicated 200 Mbps fiber connection with backup lines for zero downtime.",
            img: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=1000"
          },
          { 
            title: "Silent Zone", 
            desc: "Strictly enforced silence policy with acoustic treatment for perfect focus.",
            img: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=1000"
          },
          { 
            title: "Refreshment Lounge", 
            desc: "A comfortable space to take breaks, enjoy a meal, and socialize quietly.",
            img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1000"
          },
        ].map((service, i) => (
          <div key={i} className="group overflow-hidden rounded-3xl bg-white shadow-lg border border-gray-100">
            <div className="h-64 overflow-hidden">
              <img 
                src={service.img} 
                alt={service.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-8">
              <h3 className="text-3xl font-serif font-bold mb-4">{service.title}</h3>
              <p className="text-gray-600 text-lg leading-relaxed">{service.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Pricing = () => (
  <div className="pt-32 pb-24 px-6 bg-gray-50">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Simple Pricing</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Choose a plan that fits your study schedule.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {[
          { name: "5 Hours Plan", price: "₹450", period: "per month", features: ["5-hour daily access", "High-speed WiFi", "Individual desk", "Power backup"] },
          { name: "Full Day Plan", price: "₹900", period: "per month", features: ["Full day access", "High-speed WiFi", "Individual desk", "Power backup"], popular: true },
        ].map((plan, i) => (
          <div key={i} className={cn(
            "p-10 rounded-[2.5rem] flex flex-col h-full transition-all",
            plan.popular ? "bg-brand-blue text-white shadow-2xl scale-105 z-10" : "bg-white text-brand-blue shadow-lg"
          )}>
            {plan.popular && <span className="bg-brand-gold text-brand-blue text-xs font-bold uppercase tracking-widest py-1 px-4 rounded-full self-start mb-6">Best Value</span>}
            <h3 className="text-3xl font-serif font-bold mb-2">{plan.name}</h3>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-5xl font-bold">{plan.price}</span>
              <span className={plan.popular ? "text-gray-400" : "text-gray-500"}>{plan.period}</span>
            </div>
            <ul className="space-y-4 mb-12 flex-grow">
              {plan.features.map((f, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <Check size={18} className="text-brand-gold" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <Link 
              to="/contact" 
              className={cn(
                "w-full py-4 rounded-2xl font-bold text-center transition-all",
                plan.popular ? "bg-brand-gold text-brand-blue hover:bg-brand-gold/90" : "bg-brand-blue text-white hover:bg-brand-blue/90"
              )}
            >
              Get Started
            </Link>
          </div>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="mt-32 max-w-3xl mx-auto">
        <h2 className="text-4xl font-serif font-bold mb-12 text-center">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            { q: "What are the timings?", a: "We are open from 6:00 AM to 11:00 PM for standard plans, and 24/7 for our Monthly members." },
            { q: "Is there a trial period?", a: "Yes, we offer a one-day free trial so you can experience the environment before committing." },
          ].map((faq, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm">
              <h4 className="font-bold text-xl mb-3">{faq.q}</h4>
              <p className="text-gray-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    plan: '5 Hours Plan',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const getWhatsAppUrl = () => {
    const text = `*New Inquiry from ILH Website*%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Email:* ${formData.email}%0A*Plan:* ${formData.plan}%0A*Message:* ${formData.message}`;
    return `https://wa.me/919871112446?text=${text}`;
  };

  const getEmailUrl = () => {
    const subject = `New Inquiry: ${formData.name}`;
    const body = `Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nPlan: ${formData.plan}\n\nMessage:\n${formData.message}`;
    return `mailto:independentleaninghub@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8">Get in Touch</h1>
            <p className="text-xl text-gray-600 mb-12">
              Have questions? We're here to help you find your perfect study spot.
            </p>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-gold/10 text-brand-gold flex items-center justify-center rounded-xl shrink-0">
                  <MapPin />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Branch 1</h4>
                  <p className="text-gray-600 mb-2">Khasra no 4 and 21/4, Sethi enclave Part-1, near by Gd lancer school, Uttam Nagar, Mohan Garden, New Delhi, Delhi 110059</p>
                  <div className="h-48 rounded-2xl overflow-hidden shadow-sm grayscale hover:grayscale-0 transition-all">
                    <iframe 
                      src={`https://maps.google.com/maps?q=${encodeURIComponent("Independent Learning Hub Khasra no 4 and 21/4, Sethi enclave Part-1, Uttam Nagar, Mohan Garden, New Delhi, Delhi 110059")}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                      width="100%" 
                      height="100%" 
                      style={{ border: 0 }} 
                      allowFullScreen={true} 
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-gold/10 text-brand-gold flex items-center justify-center rounded-xl shrink-0">
                  <MapPin />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Branch 2</h4>
                  <p className="text-gray-600 mb-2">P, 220/221, Budh Bazar Rd, near by mcd school, Budh Bazar, Block P, Mohan Garden, Razapur Khurd, Delhi, 110059</p>
                  <div className="h-48 rounded-2xl overflow-hidden shadow-sm grayscale hover:grayscale-0 transition-all">
                    <iframe 
                      src={`https://maps.google.com/maps?q=${encodeURIComponent("Independent Learning Hub P, 220/221, Budh Bazar Rd, Budh Bazar, Block P, Mohan Garden, Razapur Khurd, Delhi, 110059")}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                      width="100%" 
                      height="100%" 
                      style={{ border: 0 }} 
                      allowFullScreen={true} 
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-gold/10 text-brand-gold flex items-center justify-center rounded-xl shrink-0">
                  <Phone />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Call or WhatsApp</h4>
                  <p className="text-gray-600 mb-3">+91 98711 12446</p>
                  <a 
                    href="https://wa.me/919871112446" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-[#128C7E] transition-all"
                  >
                    <MessageCircle size={16} fill="currentColor" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-gold/10 text-brand-gold flex items-center justify-center rounded-xl shrink-0">
                  <Mail />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Email Us</h4>
                  <p className="text-gray-600 mb-3">independentleaninghub@gmail.com</p>
                  <a 
                    href="mailto:independentleaninghub@gmail.com" 
                    className="inline-flex items-center gap-2 bg-brand-blue text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-brand-blue/90 transition-all"
                  >
                    <Mail size={16} />
                    Send an Email
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-10 md:p-16 rounded-[3rem] shadow-sm">
            {submitted ? (
              <div className="text-center py-10">
                <div className="w-20 h-20 bg-green-100 text-green-600 flex items-center justify-center rounded-full mx-auto mb-6">
                  <Check size={40} />
                </div>
                <h2 className="text-3xl font-serif font-bold mb-4">Almost Done!</h2>
                <p className="text-gray-600 mb-10">Choose how you'd like to send your inquiry to us:</p>
                
                <div className="space-y-4">
                  <a 
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 w-full bg-[#25D366] text-white py-5 rounded-2xl font-bold text-lg hover:bg-[#128C7E] transition-all shadow-xl shadow-green-500/20"
                  >
                    <MessageCircle fill="currentColor" />
                    Send via WhatsApp
                  </a>
                  <a 
                    href={getEmailUrl()}
                    className="flex items-center justify-center gap-3 w-full bg-brand-blue text-white py-5 rounded-2xl font-bold text-lg hover:bg-brand-blue/90 transition-all shadow-xl shadow-brand-blue/20"
                  >
                    <Mail />
                    Send via Email
                  </a>
                </div>

                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-12 text-gray-500 font-medium hover:text-brand-blue transition-colors"
                >
                  ← Edit your message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h2 className="text-3xl font-serif font-bold mb-8">Send a Message</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Full Name</label>
                    <input 
                      required 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold/50 transition-all" 
                      placeholder="John Doe" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Phone Number</label>
                    <input 
                      required 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold/50 transition-all" 
                      placeholder="+91 98765 43210" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Email Address</label>
                  <input 
                    required 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold/50 transition-all" 
                    placeholder="john@example.com" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Interested Plan</label>
                  <select 
                    name="plan"
                    value={formData.plan}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold/50 transition-all"
                  >
                    <option>5 Hours Plan</option>
                    <option>Full Day Plan</option>
                    <option>Other Inquiry</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Message</label>
                  <textarea 
                    rows={4} 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold/50 transition-all" 
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button type="submit" className="w-full bg-brand-blue text-white py-5 rounded-2xl font-bold text-lg hover:bg-brand-blue/90 transition-all shadow-xl shadow-brand-blue/10">
                  Review & Send
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
}
