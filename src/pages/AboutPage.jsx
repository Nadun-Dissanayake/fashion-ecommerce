import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { 
  FiAward, 
  FiUsers, 
  FiTruck, 
  FiShield,
  FiHeart,
  FiStar,
  FiChevronRight,
  FiTrendingUp,
  FiGlobe,
  FiClock,
  FiTarget,
  FiEye,
  FiBriefcase
} from 'react-icons/fi';

const AboutPage = () => {
  const [stats, setStats] = useState({
    customers: 0,
    orders: 0,
    products: 0,
    years: 0
  });

  // Animate stats on load
  useEffect(() => {
    const targets = {
      customers: 150000,
      orders: 500000,
      products: 10000,
      years: 5
    };

    const duration = 2000;
    const steps = 50;
    const increment = {
      customers: Math.ceil(targets.customers / steps),
      orders: Math.ceil(targets.orders / steps),
      products: Math.ceil(targets.products / steps),
      years: Math.ceil(targets.years / steps)
    };

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      setStats({
        customers: Math.min(currentStep * increment.customers, targets.customers),
        orders: Math.min(currentStep * increment.orders, targets.orders),
        products: Math.min(currentStep * increment.products, targets.products),
        years: Math.min(currentStep * increment.years, targets.years)
      });

      if (currentStep >= steps) {
        clearInterval(interval);
      }
    }, duration / steps);

    return () => clearInterval(interval);
  }, []);

  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b786d4d5?w=300&h=300&fit=crop&crop=face',
      bio: 'With over 15 years of experience in e-commerce, Sarah founded Exclusive with a vision to revolutionize online shopping.',
      social: {
        twitter: '#',
        linkedin: '#',
        instagram: '#'
      }
    },
    {
      name: 'Michael Chen',
      role: 'Head of Operations',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
      bio: 'Michael ensures that every order reaches our customers efficiently and on time, with the highest quality standards.',
      social: {
        twitter: '#',
        linkedin: '#',
        instagram: '#'
      }
    },
    {
      name: 'Emily Rodriguez',
      role: 'Customer Experience Director',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face',
      bio: 'Emily leads our customer support team, ensuring every interaction with our customers is exceptional.',
      social: {
        twitter: '#',
        linkedin: '#',
        instagram: '#'
      }
    },
    {
      name: 'David Kim',
      role: 'Product Innovation Lead',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=300&fit=crop&crop=face',
      bio: 'David scouts the latest trends and technologies to bring innovative products to our customers.',
      social: {
        twitter: '#',
        linkedin: '#',
        instagram: '#'
      }
    }
  ];

  const milestones = [
    {
      year: 2019,
      title: 'The Beginning',
      description: 'Exclusive was founded with a simple mission: to provide quality products at affordable prices.',
      icon: FiStar
    },
    {
      year: 2020,
      title: 'First Million',
      description: 'Reached 1 million customers and expanded our product catalog to 5,000+ items.',
      icon: FiTrendingUp
    },
    {
      year: 2021,
      title: 'Global Expansion',
      description: 'Launched international shipping to 50+ countries worldwide.',
      icon: FiGlobe
    },
    {
      year: 2022,
      title: 'Warehouse Network',
      description: 'Opened 5 new warehouses across the country for faster delivery.',
      icon: FiTruck
    },
    {
      year: 2023,
      title: '10 Million Orders',
      description: 'Celebrated processing over 10 million orders with 99.9% satisfaction rate.',
      icon: FiAward
    },
    {
      year: 2024,
      title: 'Today & Beyond',
      description: 'Continuing to innovate and serve our growing community of loyal customers.',
      icon: FiHeart
    }
  ];

  const values = [
    {
      icon: FiHeart,
      title: 'Customer First',
      description: 'We put our customers at the heart of everything we do, ensuring their satisfaction is our top priority.'
    },
    {
      icon: FiShield,
      title: 'Quality Assured',
      description: 'Every product undergoes rigorous quality checks to meet our high standards.'
    },
    {
      icon: FiTruck,
      title: 'Fast Delivery',
      description: 'Our efficient logistics network ensures your orders reach you as quickly as possible.'
    },
    {
      icon: FiAward,
      title: 'Best Prices',
      description: 'We work directly with manufacturers to bring you the best prices without compromising quality.'
    },
    {
      icon: FiGlobe,
      title: 'Sustainability',
      description: 'Committed to eco-friendly packaging and reducing our carbon footprint.'
    },
    {
      icon: FiUsers,
      title: 'Community Focused',
      description: 'Building a community of satisfied customers who trust us with their shopping needs.'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* <Header /> */}
      
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4 border-b">
        <div className="container mx-auto px-4">
          <nav className="flex items-center text-sm text-gray-600">
            <Link to="/" className="hover:text-primary">Home</Link>
            <FiChevronRight className="mx-2" size={12} />
            <span className="text-gray-900 font-medium">About Us</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-gray-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1556742031-c6961e8560b0?w=1200&fit=crop" 
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 py-20 md:py-28 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Our Story of <span className="text-primary">Excellence</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Since 2019, Exclusive has been redefining the online shopping experience, 
              bringing quality products and exceptional service to millions of customers worldwide.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="bg-primary hover:bg-red-600 text-white px-8 py-3 rounded-md text-lg font-semibold transition-colors"
              >
                Shop Our Products
              </Link>
              <Link
                to="/contact"
                className="bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 px-8 py-3 rounded-md text-lg font-semibold transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                {stats.customers.toLocaleString()}+
              </div>
              <div className="text-gray-600">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                {stats.orders.toLocaleString()}+
              </div>
              <div className="text-gray-600">Orders Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                {stats.products.toLocaleString()}+
              </div>
              <div className="text-gray-600">Products Available</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                {stats.years}+
              </div>
              <div className="text-gray-600">Years of Excellence</div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                More Than Just an <span className="text-primary">E-commerce Store</span>
              </h2>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                Exclusive began with a simple idea: shopping should be easy, enjoyable, and accessible to everyone. 
                What started as a small online store has grown into a trusted destination for millions of shoppers worldwide.
              </p>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                We partner with the best manufacturers and brands to bring you a curated selection of high-quality 
                products at competitive prices. From electronics to fashion, home goods to beauty products, 
                we've got everything you need under one virtual roof.
              </p>
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="flex items-center">
                  <div className="bg-primary/10 p-3 rounded-full mr-4">
                    <FiTruck className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">Fast Shipping</h4>
                    <p className="text-sm text-gray-600">2-3 day delivery</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-primary/10 p-3 rounded-full mr-4">
                    <FiShield className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">Secure Payments</h4>
                    <p className="text-sm text-gray-600">100% protected</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-primary/10 p-3 rounded-full mr-4">
                    <FiClock className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">24/7 Support</h4>
                    <p className="text-sm text-gray-600">Always here to help</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-primary/10 p-3 rounded-full mr-4">
                    <FiHeart className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">Easy Returns</h4>
                    <p className="text-sm text-gray-600">30-day guarantee</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=400&fit=crop" 
                  alt="Warehouse"
                  className="rounded-lg shadow-lg h-48 w-full object-cover"
                />
                <img 
                  src="https://images.unsplash.com/photo-1556740714-a8395b3bf30f?w=400&h=400&fit=crop" 
                  alt="Customer Service"
                  className="rounded-lg shadow-lg h-64 w-full object-cover"
                />
              </div>
              <div className="space-y-4 mt-8">
                <img 
                  src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=400&h=400&fit=crop" 
                  alt="Products"
                  className="rounded-lg shadow-lg h-64 w-full object-cover"
                />
                <img 
                  src="https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=400&h=400&fit=crop" 
                  alt="Packaging"
                  className="rounded-lg shadow-lg h-48 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-6">
                <FiTarget className="text-blue-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide a seamless, enjoyable, and secure online shopping experience 
                that exceeds customer expectations and delivers exceptional value.
              </p>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-purple-100 rounded-full mb-6">
                <FiEye className="text-purple-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To become the world's most trusted and customer-centric e-commerce 
                platform, revolutionizing the way people shop online.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do, from product selection to customer service
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg p-8 text-center hover:shadow-lg transition-shadow group"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <value.icon className="text-primary group-hover:text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Journey</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Key milestones that have shaped our growth and success
            </p>
          </div>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary/20 hidden md:block"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                    <div className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                      <div className="text-2xl font-bold text-primary mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-bold mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  
                  <div className="hidden md:block w-2/12 relative">
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white">
                      <milestone.icon size={24} />
                    </div>
                  </div>
                  
                  <div className="w-full md:w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Leadership Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The passionate people behind Exclusive who work tirelessly to bring you the best shopping experience
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="group">
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                    <div className="flex space-x-4">
                      <a href={member.social.twitter} className="text-white hover:text-primary transition-colors">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                        </svg>
                      </a>
                      <a href={member.social.linkedin} className="text-white hover:text-primary transition-colors">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                        </svg>
                      </a>
                      <a href={member.social.instagram} className="text-white hover:text-primary transition-colors">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-gray-600 mb-2">{member.role}</p>
                <p className="text-sm text-gray-500">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Johnson',
                rating: 5,
                comment: 'Exclusive has completely changed how I shop online. Their customer service is exceptional, and the product quality is always top-notch. Highly recommended!',
                image: 'https://images.unsplash.com/photo-1494790108755-2616b786d4d5?w=50&h=50&fit=crop&crop=face'
              },
              {
                name: 'Michael Chen',
                rating: 5,
                comment: 'Best prices online! I\'ve been shopping here for over 2 years and never been disappointed. Fast shipping and great customer support.',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face'
              },
              {
                name: 'Emma Wilson',
                rating: 4,
                comment: 'Great selection of products and amazing deals. The website is easy to use and checkout process is smooth. Will definitely shop again!',
                image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face'
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <FiStar key={i} size={16} className={i < testimonial.rating ? 'fill-current' : ''} />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{testimonial.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Shopping?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join millions of satisfied customers and experience the Exclusive difference today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/shop"
              className="bg-white text-primary hover:bg-gray-100 px-8 py-3 rounded-md text-lg font-semibold transition-colors"
            >
              Shop Now
            </Link>
            <Link
              to="/signup"
              className="bg-transparent border-2 border-white hover:bg-white hover:text-primary px-8 py-3 rounded-md text-lg font-semibold transition-colors"
            >
              Create Account
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;