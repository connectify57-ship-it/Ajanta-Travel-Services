import React, { useState, useEffect } from 'react';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('hotels');
  const [visibleSections, setVisibleSections] = useState<{[key: string]: boolean}>({});
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Check which sections are visible
      const sections = document.querySelectorAll('[data-section]');
      sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight - 100;
        if (isVisible) {
          setVisibleSections(prev => ({ ...prev, [section.id]: true }));
        }
      });
    };

    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      if (window.innerWidth > 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    handleScroll(); // Check initial visibility
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Check if mobile
  const isMobile = windowWidth <= 768;
  const isTablet = windowWidth > 768 && windowWidth <= 1024;
  const isSmallMobile = windowWidth <= 480;

  // Expanded Food Items (20+ items)
  const foodItems = [
    // Fine Dining Section
    { 
      id: 1, 
      name: 'Lobster Thermidor', 
      restaurant: 'Le Bernardin',
      cuisine: 'French', 
      price: '$85', 
      rating: 4.9,
      reviews: 1243,
      deliveryTime: '35-45 min',
      chef: 'Chef Eric Ripert',
      popular: true,
      image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 2, 
      name: 'Wagyu Beef Steak', 
      restaurant: 'Cut by Wolfgang Puck',
      cuisine: 'Steakhouse', 
      price: '$120', 
      rating: 4.8,
      reviews: 892,
      deliveryTime: '40-50 min',
      chef: 'Chef Wolfgang Puck',
      popular: true,
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 3, 
      name: 'Pad Thai with Prawns', 
      restaurant: 'Thai Basil',
      cuisine: 'Thai', 
      price: '$28', 
      rating: 4.6,
      reviews: 2156,
      deliveryTime: '25-35 min',
      chef: 'Chef Andy Yang',
      image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 4, 
      name: 'Sushi Deluxe Platter', 
      restaurant: 'Nobu',
      cuisine: 'Japanese', 
      price: '$95', 
      rating: 4.9,
      reviews: 3421,
      deliveryTime: '30-40 min',
      chef: 'Chef Nobu Matsuhisa',
      popular: true,
      image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 5, 
      name: 'Truffle Pasta', 
      restaurant: 'Carbone',
      cuisine: 'Italian', 
      price: '$65', 
      rating: 4.7,
      reviews: 1876,
      deliveryTime: '35-45 min',
      chef: 'Chef Mario Carbone',
      image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 6, 
      name: 'Dim Sum Platter', 
      restaurant: 'Din Tai Fung',
      cuisine: 'Chinese', 
      price: '$42', 
      rating: 4.7,
      reviews: 4321,
      deliveryTime: '30-40 min',
      chef: 'Chef Yang Bingyi',
      popular: true,
      image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    
    // Street Food Section
    { 
      id: 7, 
      name: 'Bao Buns with Pork Belly', 
      restaurant: 'Momofuku',
      cuisine: 'Asian Fusion', 
      price: '$16', 
      rating: 4.5,
      reviews: 987,
      deliveryTime: '20-30 min',
      chef: 'Chef David Chang',
      image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 8, 
      name: 'Fish Tacos', 
      restaurant: 'Puesto',
      cuisine: 'Mexican', 
      price: '$22', 
      rating: 4.4,
      reviews: 765,
      deliveryTime: '25-35 min',
      chef: 'Chef Luis Villanueva',
      image: 'https://images.unsplash.com/photo-1512838243191-e81e8f66f1fd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 9, 
      name: 'Poke Bowl', 
      restaurant: 'Sweetfin',
      cuisine: 'Hawaiian', 
      price: '$24', 
      rating: 4.6,
      reviews: 654,
      deliveryTime: '20-30 min',
      chef: 'Chef Dakota Weiss',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 10, 
      name: 'Margherita Pizza', 
      restaurant: 'Pizzeria Mozza',
      cuisine: 'Italian', 
      price: '$28', 
      rating: 4.8,
      reviews: 2341,
      deliveryTime: '30-40 min',
      chef: 'Chef Nancy Silverton',
      popular: true,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    
    // Desserts Section
    { 
      id: 11, 
      name: 'Molten Chocolate Cake', 
      restaurant: 'The Chocolate Room',
      cuisine: 'Dessert', 
      price: '$14', 
      rating: 4.9,
      reviews: 1543,
      deliveryTime: '25-35 min',
      chef: 'Chef Dominique Ansel',
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 12, 
      name: 'Crème Brûlée', 
      restaurant: 'Bouchon Bakery',
      cuisine: 'French', 
      price: '$12', 
      rating: 4.7,
      reviews: 876,
      deliveryTime: '20-30 min',
      chef: 'Chef Thomas Keller',
      image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 13, 
      name: 'Tiramisu', 
      restaurant: 'Eataly',
      cuisine: 'Italian', 
      price: '$11', 
      rating: 4.6,
      reviews: 987,
      deliveryTime: '20-30 min',
      chef: 'Chef Lidia Bastianich',
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 14, 
      name: 'Matcha Cheesecake', 
      restaurant: 'Lady M',
      cuisine: 'Japanese', 
      price: '$15', 
      rating: 4.8,
      reviews: 1245,
      deliveryTime: '25-35 min',
      chef: 'Chef Emiko Wada',
      image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    
    // Healthy Options
    { 
      id: 15, 
      name: 'Quinoa Buddha Bowl', 
      restaurant: 'Sweetgreen',
      cuisine: 'Healthy', 
      price: '$18', 
      rating: 4.5,
      reviews: 765,
      deliveryTime: '15-25 min',
      chef: 'Chef Nicolas Jammet',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 16, 
      name: 'Acai Bowl', 
      restaurant: 'Juice Press',
      cuisine: 'Healthy', 
      price: '$16', 
      rating: 4.4,
      reviews: 543,
      deliveryTime: '15-25 min',
      chef: 'Chef Marcus Antebi',
      image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    
    // Asian Specialties
    { 
      id: 17, 
      name: 'Ramen Tonkotsu', 
      restaurant: 'Ippudo',
      cuisine: 'Japanese', 
      price: '$21', 
      rating: 4.8,
      reviews: 2876,
      deliveryTime: '25-35 min',
      chef: 'Chef Shigemi Kawahara',
      popular: true,
      image: 'https://images.unsplash.com/photo-1557872943-16a5ac26437e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 18, 
      name: 'Green Curry', 
      restaurant: 'Kin Khao',
      cuisine: 'Thai', 
      price: '$23', 
      rating: 4.6,
      reviews: 987,
      deliveryTime: '30-40 min',
      chef: 'Chef Pim Techamuanvivit',
      image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 19, 
      name: 'Bibimbap', 
      restaurant: 'BCD Tofu House',
      cuisine: 'Korean', 
      price: '$19', 
      rating: 4.5,
      reviews: 765,
      deliveryTime: '25-35 min',
      chef: 'Chef Hee Sook Lee',
      image: 'https://images.unsplash.com/photo-1543353071-873f17a7a088?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 20, 
      name: 'Pho Bo', 
      restaurant: 'Pho 79',
      cuisine: 'Vietnamese', 
      price: '$17', 
      rating: 4.7,
      reviews: 1543,
      deliveryTime: '20-30 min',
      chef: 'Chef Ly Le',
      image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 21, 
      name: 'Butter Chicken', 
      restaurant: 'Bombay Palace',
      cuisine: 'Indian', 
      price: '$24', 
      rating: 4.8,
      reviews: 1987,
      deliveryTime: '35-45 min',
      chef: 'Chef Vikram Khanna',
      popular: true,
      image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 22, 
      name: 'Duck Pancakes', 
      restaurant: 'Hakkasan',
      cuisine: 'Chinese', 
      price: '$38', 
      rating: 4.9,
      reviews: 2143,
      deliveryTime: '30-40 min',
      chef: 'Chef Tong Chee Hwee',
      image: 'https://images.unsplash.com/photo-1574482620816-2c0c9e3e8c7d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
  ];

  // Sample hotel data
  const hotels = [
    { 
      id: 1, 
      name: 'Grand Plaza Hotel', 
      location: 'New York', 
      price: '$299/night', 
      rating: 4.8, 
      reviews: 1243,
      amenities: ['Pool', 'Spa', 'Free WiFi', 'Restaurant'],
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 2, 
      name: 'Seaside Paradise Resort', 
      location: 'Maldives', 
      price: '$599/night', 
      rating: 4.9, 
      reviews: 892,
      amenities: ['Private Beach', 'Overwater Bungalow', 'Diving', 'Spa'],
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 3, 
      name: 'Alpine Luxury Lodge', 
      location: 'Switzerland', 
      price: '$399/night', 
      rating: 4.7, 
      reviews: 2156,
      amenities: ['Ski-in/Ski-out', 'Mountain View', 'Fireplace', 'Hot Tub'],
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 4, 
      name: 'Metropolitan Boutique Hotel', 
      location: 'Tokyo', 
      price: '$249/night', 
      rating: 4.6, 
      reviews: 3421,
      amenities: ['City View', 'Rooftop Bar', 'Gym', 'Japanese Garden'],
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKtCQtCK6s6kqYDqKva_AADIFC-E8pRHh5Cg&s' 
    },
    { 
      id: 5, 
      name: 'Desert Oasis Resort', 
      location: 'Dubai', 
      price: '$449/night', 
      rating: 4.8, 
      reviews: 1876,
      amenities: ['Infinity Pool', 'Desert Safari', 'Spa', 'Fine Dining'],
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 6, 
      name: 'Heritage Palace Hotel', 
      location: 'Jaipur', 
      price: '$189/night', 
      rating: 4.5, 
      reviews: 4321,
      amenities: ['Heritage Architecture', 'Ayurvedic Spa', 'Royal Cuisine', 'Pool'],
      image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
  ];

  // Flight data
  const flights = [
    { 
      id: 1, 
      airline: 'Emirates', 
      from: 'New York', 
      to: 'Dubai', 
      price: '$899', 
      duration: '12h 30m',
      departure: '10:30 AM',
      arrival: '7:00 AM',
      stops: 'Direct',
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 2, 
      airline: 'Singapore Airlines', 
      from: 'Los Angeles', 
      to: 'Singapore', 
      price: '$799', 
      duration: '17h 45m',
      departure: '11:15 PM',
      arrival: '6:00 AM',
      stops: '1 Stop',
      image: 'https://images.unsplash.com/photo-1542296332-2e4473f71423?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 3, 
      airline: 'British Airways', 
      from: 'London', 
      to: 'New York', 
      price: '$699', 
      duration: '7h 30m',
      departure: '9:00 AM',
      arrival: '11:30 AM',
      stops: 'Direct',
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 4, 
      airline: 'Qatar Airways', 
      from: 'Chicago', 
      to: 'Doha', 
      price: '$849', 
      duration: '14h 20m',
      departure: '8:45 PM',
      arrival: '5:15 PM',
      stops: 'Direct',
      image: 'https://images.unsplash.com/photo-1540331547168-8b63109225b7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 5, 
      airline: 'Delta Airlines', 
      from: 'Atlanta', 
      to: 'Paris', 
      price: '$679', 
      duration: '8h 15m',
      departure: '6:30 PM',
      arrival: '8:45 AM',
      stops: 'Direct',
      image: 'https://images.unsplash.com/photo-1540331547168-8b63109225b7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 6, 
      airline: 'Japan Airlines', 
      from: 'San Francisco', 
      to: 'Tokyo', 
      price: '$749', 
      duration: '11h 20m',
      departure: '12:15 PM',
      arrival: '3:30 PM',
      stops: 'Direct',
      image: 'https://images.unsplash.com/photo-1542296332-2e4473f71423?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
  ];

  // Ticket/Events data
  const tickets = [
    { 
      id: 1, 
      name: 'Broadway: The Lion King', 
      venue: 'Minskoff Theatre, NYC',
      date: 'Mar 25, 2024',
      time: '7:30 PM',
      price: '$149', 
      category: 'Theater',
      availability: 'Limited',
      image: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 2, 
      name: 'Coldplay Concert', 
      venue: 'Wembley Stadium, London',
      date: 'Apr 15, 2024',
      time: '8:00 PM',
      price: '$199', 
      category: 'Concert',
      availability: 'Selling Fast',
      image: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 3, 
      name: 'UEFA Champions League Final', 
      venue: 'Wembley Stadium, London',
      date: 'Jun 1, 2024',
      time: '7:45 PM',
      price: '$599', 
      category: 'Sports',
      availability: 'Premium',
      image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 4, 
      name: 'Cirque du Soleil: OVO', 
      venue: 'Royal Albert Hall',
      date: 'May 10, 2024',
      time: '7:00 PM',
      price: '$89', 
      category: 'Circus',
      availability: 'Available',
      image: 'https://images.unsplash.com/photo-1528164344705-47542687000f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 5, 
      name: 'Metropolitan Opera: La Traviata', 
      venue: 'Lincoln Center, NYC',
      date: 'Apr 5, 2024',
      time: '7:00 PM',
      price: '$129', 
      category: 'Opera',
      availability: 'Limited',
      image: 'https://images.unsplash.com/photo-1503095396549-807759245b35?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
    { 
      id: 6, 
      name: 'Comedy Night: Kevin Hart', 
      venue: 'O2 Arena, London',
      date: 'Mar 30, 2024',
      time: '9:00 PM',
      price: '$149', 
      category: 'Comedy',
      availability: 'Last Few',
      image: 'https://images.unsplash.com/photo-1527224857830-43a7acc85260?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' 
    },
  ];

  // Responsive container style
  const getResponsiveContainerStyle = () => ({
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    color: '#333',
    backgroundColor: '#ffffff',
    margin: 0,
    padding: 0,
    lineHeight: 1.6,
    overflowX: 'hidden' as const,
    width: '100%',
  });

  // Responsive navbar style
  const getNavbarStyle = () => ({
    position: 'fixed' as const,
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.98)' : 'white',
    boxShadow: scrolled ? '0 2px 30px rgba(0,0,0,0.08)' : 'none',
    padding: isMobile ? '0.8rem 4%' : '1rem 5%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 1000,
    transition: 'all 0.3s ease',
    borderBottom: '1px solid #f0f0f0',
  });

  // Responsive logo style
  const getLogoStyle = () => ({
    fontSize: isSmallMobile ? '1.3rem' : isMobile ? '1.5rem' : '1.8rem',
    fontWeight: 'bold',
    color: '#2c3e50',
    letterSpacing: '-0.5px',
  });

  // Responsive nav links style
  const getNavLinksStyle = () => {
    if (isMobile) {
      return {
        display: mobileMenuOpen ? 'flex' : 'none',
        flexDirection: 'column' as const,
        position: 'absolute' as const,
        top: '60px',
        left: 0,
        right: 0,
        backgroundColor: 'white',
        padding: '1.5rem',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        gap: '1rem',
        borderBottom: '1px solid #f0f0f0',
        zIndex: 999,
      };
    }
    return {
      display: 'flex',
      gap: isTablet ? '1.5rem' : '2.5rem',
      alignItems: 'center',
    };
  };

  // Responsive hero style
  const getHeroStyle = () => ({
    marginTop: isMobile ? '60px' : '70px',
    background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)',
    padding: isMobile ? '2rem 4%' : isTablet ? '3rem 5%' : '5rem 5%',
    display: 'flex',
    flexDirection: (isMobile || isTablet) ? ('column' as const) : ('row' as const),
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: isMobile ? '1.5rem' : '3rem',
    textAlign: (isMobile || isTablet) ? ('center' as const) : ('left' as const),
  });

  // Responsive hero title style
  const getHeroTitleStyle = () => ({
    fontSize: isSmallMobile ? '2rem' : isMobile ? '2.2rem' : isTablet ? '2.8rem' : '3.5rem',
    fontWeight: '800',
    lineHeight: 1.2,
    marginBottom: isMobile ? '1rem' : '1.5rem',
    color: '#2c3e50',
  });

  // Responsive search box style
  const getSearchBoxStyle = () => ({
    backgroundColor: 'white',
    borderRadius: '60px',
    padding: isMobile ? '0.3rem' : '0.5rem',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: (isMobile ? ('column' as const) : ('row' as const)),
    alignItems: 'center',
    maxWidth: isMobile ? '100%' : '600px',
    gap: isMobile ? '0.5rem' : 0,
  });

  // Responsive services grid
  const getServicesGridStyle = () => ({
    display: 'grid',
    gridTemplateColumns: isSmallMobile 
      ? '1fr' 
      : isMobile 
        ? 'repeat(2, 1fr)' 
        : isTablet 
          ? 'repeat(2, 1fr)' 
          : 'repeat(4, 1fr)',
    gap: isMobile ? '1rem' : '2rem',
    marginTop: '2rem',
  });

  // Responsive content grid
  const getContentGridStyle = () => ({
    display: 'grid',
    gridTemplateColumns: isSmallMobile 
      ? '1fr' 
      : isMobile 
        ? '1fr' 
        : isTablet 
          ? 'repeat(2, 1fr)' 
          : 'repeat(3, 1fr)',
    gap: isMobile ? '1rem' : '2rem',
    padding: isMobile ? '0 2%' : '0 5%',
  });

  // Responsive category tabs
  const getCategoryTabsStyle = () => ({
    display: 'flex',
    justifyContent: 'center',
    gap: isSmallMobile ? '0.3rem' : isMobile ? '0.5rem' : '1rem',
    marginBottom: '2rem',
    flexWrap: 'wrap' as const,
  });

  // Responsive category tab style
  const getCategoryTabStyle = (tabName: string) => ({
    padding: isSmallMobile 
      ? '0.4rem 0.6rem' 
      : isMobile 
        ? '0.5rem 0.8rem' 
        : '0.8rem 2rem',
    border: 'none',
    backgroundColor: activeTab === tabName ? '#3498db' : '#f0f0f0',
    color: activeTab === tabName ? 'white' : '#555',
    borderRadius: '50px',
    fontSize: isSmallMobile ? '0.7rem' : isMobile ? '0.8rem' : '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    whiteSpace: 'nowrap' as const,
  });

  // Responsive stats grid
  const getStatsGridStyle = () => ({
    display: 'grid',
    gridTemplateColumns: isSmallMobile 
      ? '1fr' 
      : isMobile 
        ? 'repeat(2, 1fr)' 
        : 'repeat(4, 1fr)',
    gap: isMobile ? '1rem' : '2rem',
    marginTop: '2rem',
  });

  // Responsive stat item style
  const getStatItemStyle = (index: number) => ({
    textAlign: 'center' as const,
    opacity: visibleSections['stats'] ? 1 : 0,
    transform: visibleSections['stats'] ? 'translateY(0)' : 'translateY(50px)',
    transition: `opacity 0.6s ease, transform 0.6s ease`,
    padding: isMobile ? '1rem' : '2rem',
    backgroundColor: 'white',
    borderRadius: '20px',
    boxShadow: '0 5px 20px rgba(0,0,0,0.05)',
  });

  // Responsive stat number style
  const getStatNumberStyle = () => ({
    fontSize: isSmallMobile ? '1.8rem' : isMobile ? '2rem' : '2.5rem',
    fontWeight: '700',
    color: '#3498db',
    marginBottom: '0.3rem',
  });

  // Responsive newsletter form
  const getNewsletterFormStyle = () => ({
    display: 'flex',
    flexDirection: (isMobile ? ('column' as const) : ('row' as const)),
    gap: '1rem',
    justifyContent: 'center',
  });

  // Responsive footer grid
  const getFooterGridStyle = () => ({
    display: 'grid',
    gridTemplateColumns: isSmallMobile 
      ? '1fr' 
      : isMobile 
        ? 'repeat(2, 1fr)' 
        : 'repeat(4, 1fr)',
    gap: isMobile ? '1.5rem' : '2rem',
    marginBottom: '2rem',
  });

  // Add animations
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      @keyframes fadeInRight {
        from {
          opacity: 0;
          transform: translateX(30px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
      
      @keyframes pulseIn {
        0% {
          opacity: 0;
          transform: scale(0.9);
        }
        50% {
          opacity: 0.5;
          transform: scale(1.02);
        }
        100% {
          opacity: 1;
          transform: scale(1);
        }
      }
      
      @keyframes tagPop {
        0% {
          transform: scale(0);
        }
        50% {
          transform: scale(1.2);
        }
        100% {
          transform: scale(1);
        }
      }
      
      @keyframes statPop {
        0% {
          transform: scale(0);
        }
        60% {
          transform: scale(1.1);
        }
        100% {
          transform: scale(1);
        }
      }
      
      @keyframes float {
        0% {
          transform: translateY(0px);
        }
        50% {
          transform: translateY(-10px);
        }
        100% {
          transform: translateY(0px);
        }
      }
      
      .card-hover {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }
      
      .card-hover:hover {
        transform: translateY(-10px) scale(1.02);
        box-shadow: 0 30px 60px rgba(52, 152, 219, 0.2);
      }
      
      .card-hover:hover img {
        transform: scale(1.1);
      }
      
      .service-card {
        transition: all 0.3s ease;
      }
      
      .service-card:hover {
        transform: translateY(-10px);
        box-shadow: 0 20px 40px rgba(52, 152, 219, 0.15);
      }
      
      .service-card:hover .service-icon {
        animation: float 2s ease-in-out infinite;
      }
      
      button {
        transition: all 0.3s ease;
      }
      
      button:hover {
        background-color: #3498db !important;
        color: white !important;
        transform: scale(1.05);
        box-shadow: 0 10px 20px rgba(52, 152, 219, 0.3);
      }
      
      .nav-link {
        transition: color 0.3s ease;
      }
      
      .nav-link:hover {
        color: #3498db !important;
      }
      
      .tag {
        transition: all 0.3s ease;
      }
      
      .tag:hover {
        background-color: #3498db;
        color: white;
        transform: scale(1.1);
      }
      
      /* Mobile specific hover adjustments */
      @media (max-width: 768px) {
        .card-hover:hover {
          transform: translateY(-5px) scale(1.01);
        }
        
        button:hover {
          transform: scale(1.02);
        }
      }
      
      /* Tablet specific adjustments */
      @media (min-width: 769px) and (max-width: 1024px) {
        .card-hover:hover {
          transform: translateY(-8px) scale(1.02);
        }
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  // Group food items by category
  const fineDining = foodItems.slice(0, 6);
  const streetFood = foodItems.slice(6, 10);
  const desserts = foodItems.slice(10, 14);
  const healthy = foodItems.slice(14, 16);
  const asianSpecialties = foodItems.slice(16, 22);

  const renderContent = () => {
    if (activeTab === 'food') {
      return (
        <>
          {/* Fine Dining Section */}
          <div style={{ marginTop: '2rem', padding: isMobile ? '1rem 2%' : '2rem 5%', backgroundColor: '#f8f9fa', borderRadius: isMobile ? '15px' : '30px' }}>
            <h3 style={{ fontSize: isMobile ? '1.4rem' : '1.8rem', fontWeight: '700', color: '#2c3e50', marginBottom: '1.5rem', paddingLeft: '0.5rem', borderLeft: '4px solid #3498db' }}>
              🌟 Fine Dining Experience
            </h3>
            <div style={getContentGridStyle()}>
              {fineDining.map(item => (
                <div 
                  key={item.id} 
                  style={{
                    backgroundColor: 'white',
                    borderRadius: isMobile ? '12px' : '20px',
                    overflow: 'hidden',
                    boxShadow: '0 5px 20px rgba(0,0,0,0.05)',
                    border: '1px solid #f0f0f0',
                    animation: `pulseIn 0.6s ease-out ${item.id * 0.1}s`,
                  }}
                  className="card-hover"
                >
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    style={{ 
                      width: '100%', 
                      height: isMobile ? '150px' : isTablet ? '180px' : '200px', 
                      objectFit: 'cover',
                      transition: 'transform 0.5s ease'
                    }} 
                  />
                  <div style={{ padding: isMobile ? '1rem' : '1.5rem' }}>
                    <h3 style={{ fontSize: isMobile ? '1rem' : '1.2rem', fontWeight: '600', marginBottom: '0.3rem', color: '#2c3e50' }}>{item.name}</h3>
                    <p style={{ color: '#7f8c8d', fontSize: isMobile ? '0.8rem' : '0.9rem', marginBottom: '0.3rem' }}>🍽️ {item.restaurant}</p>
                    <p style={{ color: '#7f8c8d', fontSize: isMobile ? '0.8rem' : '0.9rem', marginBottom: '0.3rem' }}>👨‍🍳 {item.chef}</p>
                    <p style={{ fontSize: isMobile ? '1rem' : '1.1rem', fontWeight: '600', color: '#3498db', marginBottom: '0.5rem' }}>{item.price}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '0.8rem' }}>
                      <span style={{ 
                        backgroundColor: item.popular ? '#3498db' : '#f0f0f0', 
                        color: item.popular ? 'white' : '#555',
                        padding: '0.2rem 0.5rem', 
                        borderRadius: '50px', 
                        fontSize: isMobile ? '0.7rem' : '0.8rem' 
                      }}>
                        ⭐ {item.rating}
                      </span>
                      <span style={{ backgroundColor: '#f0f0f0', padding: '0.2rem 0.5rem', borderRadius: '50px', fontSize: isMobile ? '0.7rem' : '0.8rem' }}>
                        📝 {item.reviews}
                      </span>
                      <span style={{ backgroundColor: '#f0f0f0', padding: '0.2rem 0.5rem', borderRadius: '50px', fontSize: isMobile ? '0.7rem' : '0.8rem' }}>
                        🛵 {item.deliveryTime}
                      </span>
                    </div>
                    <button style={{
                      backgroundColor: 'transparent',
                      border: '2px solid #3498db',
                      color: '#3498db',
                      padding: isMobile ? '0.4rem 1rem' : '0.5rem 1.5rem',
                      borderRadius: '50px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      width: '100%',
                      fontSize: isMobile ? '0.9rem' : '1rem',
                    }}>Order Now</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Street Food Section */}
          <div style={{ marginTop: '2rem', padding: isMobile ? '1rem 2%' : '2rem 5%', backgroundColor: '#f8f9fa', borderRadius: isMobile ? '15px' : '30px' }}>
            <h3 style={{ fontSize: isMobile ? '1.4rem' : '1.8rem', fontWeight: '700', color: '#2c3e50', marginBottom: '1.5rem', paddingLeft: '0.5rem', borderLeft: '4px solid #3498db' }}>
              🌮 Street Food Delights
            </h3>
            <div style={getContentGridStyle()}>
              {streetFood.map(item => (
                <div 
                  key={item.id} 
                  style={{
                    backgroundColor: 'white',
                    borderRadius: isMobile ? '12px' : '20px',
                    overflow: 'hidden',
                    boxShadow: '0 5px 20px rgba(0,0,0,0.05)',
                    border: '1px solid #f0f0f0',
                  }}
                  className="card-hover"
                >
                  <img src={item.image} alt={item.name} style={{ width: '100%', height: isMobile ? '150px' : '200px', objectFit: 'cover' }} />
                  <div style={{ padding: isMobile ? '1rem' : '1.5rem' }}>
                    <h3 style={{ fontSize: isMobile ? '1rem' : '1.2rem', fontWeight: '600', marginBottom: '0.3rem' }}>{item.name}</h3>
                    <p style={{ fontSize: isMobile ? '0.8rem' : '0.9rem', color: '#7f8c8d' }}>🍽️ {item.restaurant}</p>
                    <p style={{ fontSize: isMobile ? '0.8rem' : '0.9rem', color: '#7f8c8d' }}>👨‍🍳 {item.chef}</p>
                    <p style={{ fontSize: isMobile ? '1rem' : '1.1rem', fontWeight: '600', color: '#3498db' }}>{item.price}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '0.8rem' }}>
                      <span style={{ backgroundColor: '#f0f0f0', padding: '0.2rem 0.5rem', borderRadius: '50px', fontSize: isMobile ? '0.7rem' : '0.8rem' }}>⭐ {item.rating}</span>
                      <span style={{ backgroundColor: '#f0f0f0', padding: '0.2rem 0.5rem', borderRadius: '50px', fontSize: isMobile ? '0.7rem' : '0.8rem' }}>📝 {item.reviews}</span>
                      <span style={{ backgroundColor: '#f0f0f0', padding: '0.2rem 0.5rem', borderRadius: '50px', fontSize: isMobile ? '0.7rem' : '0.8rem' }}>🛵 {item.deliveryTime}</span>
                    </div>
                    <button style={{
                      backgroundColor: 'transparent',
                      border: '2px solid #3498db',
                      color: '#3498db',
                      padding: isMobile ? '0.4rem 1rem' : '0.5rem 1.5rem',
                      borderRadius: '50px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      width: '100%',
                      fontSize: isMobile ? '0.9rem' : '1rem',
                    }}>Order Now</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Desserts Section */}
          <div style={{ marginTop: '2rem', padding: isMobile ? '1rem 2%' : '2rem 5%', backgroundColor: '#f8f9fa', borderRadius: isMobile ? '15px' : '30px' }}>
            <h3 style={{ fontSize: isMobile ? '1.4rem' : '1.8rem', fontWeight: '700', color: '#2c3e50', marginBottom: '1.5rem', paddingLeft: '0.5rem', borderLeft: '4px solid #3498db' }}>
              🍰 Decadent Desserts
            </h3>
            <div style={getContentGridStyle()}>
              {desserts.map(item => (
                <div 
                  key={item.id} 
                  style={{
                    backgroundColor: 'white',
                    borderRadius: isMobile ? '12px' : '20px',
                    overflow: 'hidden',
                    boxShadow: '0 5px 20px rgba(0,0,0,0.05)',
                    border: '1px solid #f0f0f0',
                  }}
                  className="card-hover"
                >
                  <img src={item.image} alt={item.name} style={{ width: '100%', height: isMobile ? '150px' : '200px', objectFit: 'cover' }} />
                  <div style={{ padding: isMobile ? '1rem' : '1.5rem' }}>
                    <h3 style={{ fontSize: isMobile ? '1rem' : '1.2rem', fontWeight: '600', marginBottom: '0.3rem' }}>{item.name}</h3>
                    <p style={{ fontSize: isMobile ? '0.8rem' : '0.9rem', color: '#7f8c8d' }}>🍽️ {item.restaurant}</p>
                    <p style={{ fontSize: isMobile ? '0.8rem' : '0.9rem', color: '#7f8c8d' }}>👨‍🍳 {item.chef}</p>
                    <p style={{ fontSize: isMobile ? '1rem' : '1.1rem', fontWeight: '600', color: '#3498db' }}>{item.price}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '0.8rem' }}>
                      <span style={{ backgroundColor: '#f0f0f0', padding: '0.2rem 0.5rem', borderRadius: '50px', fontSize: isMobile ? '0.7rem' : '0.8rem' }}>⭐ {item.rating}</span>
                      <span style={{ backgroundColor: '#f0f0f0', padding: '0.2rem 0.5rem', borderRadius: '50px', fontSize: isMobile ? '0.7rem' : '0.8rem' }}>📝 {item.reviews}</span>
                      <span style={{ backgroundColor: '#f0f0f0', padding: '0.2rem 0.5rem', borderRadius: '50px', fontSize: isMobile ? '0.7rem' : '0.8rem' }}>🛵 {item.deliveryTime}</span>
                    </div>
                    <button style={{
                      backgroundColor: 'transparent',
                      border: '2px solid #3498db',
                      color: '#3498db',
                      padding: isMobile ? '0.4rem 1rem' : '0.5rem 1.5rem',
                      borderRadius: '50px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      width: '100%',
                      fontSize: isMobile ? '0.9rem' : '1rem',
                    }}>Order Now</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Healthy Options */}
          <div style={{ marginTop: '2rem', padding: isMobile ? '1rem 2%' : '2rem 5%', backgroundColor: '#f8f9fa', borderRadius: isMobile ? '15px' : '30px' }}>
            <h3 style={{ fontSize: isMobile ? '1.4rem' : '1.8rem', fontWeight: '700', color: '#2c3e50', marginBottom: '1.5rem', paddingLeft: '0.5rem', borderLeft: '4px solid #3498db' }}>
              🥗 Healthy Choices
            </h3>
            <div style={getContentGridStyle()}>
              {healthy.map(item => (
                <div 
                  key={item.id} 
                  style={{
                    backgroundColor: 'white',
                    borderRadius: isMobile ? '12px' : '20px',
                    overflow: 'hidden',
                    boxShadow: '0 5px 20px rgba(0,0,0,0.05)',
                    border: '1px solid #f0f0f0',
                  }}
                  className="card-hover"
                >
                  <img src={item.image} alt={item.name} style={{ width: '100%', height: isMobile ? '150px' : '200px', objectFit: 'cover' }} />
                  <div style={{ padding: isMobile ? '1rem' : '1.5rem' }}>
                    <h3 style={{ fontSize: isMobile ? '1rem' : '1.2rem', fontWeight: '600', marginBottom: '0.3rem' }}>{item.name}</h3>
                    <p style={{ fontSize: isMobile ? '0.8rem' : '0.9rem', color: '#7f8c8d' }}>🍽️ {item.restaurant}</p>
                    <p style={{ fontSize: isMobile ? '0.8rem' : '0.9rem', color: '#7f8c8d' }}>👨‍🍳 {item.chef}</p>
                    <p style={{ fontSize: isMobile ? '1rem' : '1.1rem', fontWeight: '600', color: '#3498db' }}>{item.price}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '0.8rem' }}>
                      <span style={{ backgroundColor: '#f0f0f0', padding: '0.2rem 0.5rem', borderRadius: '50px', fontSize: isMobile ? '0.7rem' : '0.8rem' }}>⭐ {item.rating}</span>
                      <span style={{ backgroundColor: '#f0f0f0', padding: '0.2rem 0.5rem', borderRadius: '50px', fontSize: isMobile ? '0.7rem' : '0.8rem' }}>📝 {item.reviews}</span>
                      <span style={{ backgroundColor: '#f0f0f0', padding: '0.2rem 0.5rem', borderRadius: '50px', fontSize: isMobile ? '0.7rem' : '0.8rem' }}>🛵 {item.deliveryTime}</span>
                    </div>
                    <button style={{
                      backgroundColor: 'transparent',
                      border: '2px solid #3498db',
                      color: '#3498db',
                      padding: isMobile ? '0.4rem 1rem' : '0.5rem 1.5rem',
                      borderRadius: '50px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      width: '100%',
                      fontSize: isMobile ? '0.9rem' : '1rem',
                    }}>Order Now</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Asian Specialties */}
          <div style={{ marginTop: '2rem', padding: isMobile ? '1rem 2%' : '2rem 5%', backgroundColor: '#f8f9fa', borderRadius: isMobile ? '15px' : '30px' }}>
            <h3 style={{ fontSize: isMobile ? '1.4rem' : '1.8rem', fontWeight: '700', color: '#2c3e50', marginBottom: '1.5rem', paddingLeft: '0.5rem', borderLeft: '4px solid #3498db' }}>
              🥢 Asian Specialties
            </h3>
            <div style={getContentGridStyle()}>
              {asianSpecialties.map(item => (
                <div 
                  key={item.id} 
                  style={{
                    backgroundColor: 'white',
                    borderRadius: isMobile ? '12px' : '20px',
                    overflow: 'hidden',
                    boxShadow: '0 5px 20px rgba(0,0,0,0.05)',
                    border: '1px solid #f0f0f0',
                  }}
                  className="card-hover"
                >
                  <img src={item.image} alt={item.name} style={{ width: '100%', height: isMobile ? '150px' : '200px', objectFit: 'cover' }} />
                  <div style={{ padding: isMobile ? '1rem' : '1.5rem' }}>
                    <h3 style={{ fontSize: isMobile ? '1rem' : '1.2rem', fontWeight: '600', marginBottom: '0.3rem' }}>{item.name}</h3>
                    <p style={{ fontSize: isMobile ? '0.8rem' : '0.9rem', color: '#7f8c8d' }}>🍽️ {item.restaurant}</p>
                    <p style={{ fontSize: isMobile ? '0.8rem' : '0.9rem', color: '#7f8c8d' }}>👨‍🍳 {item.chef}</p>
                    <p style={{ fontSize: isMobile ? '1rem' : '1.1rem', fontWeight: '600', color: '#3498db' }}>{item.price}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '0.8rem' }}>
                      <span style={{ 
                        backgroundColor: item.popular ? '#3498db' : '#f0f0f0', 
                        color: item.popular ? 'white' : '#555',
                        padding: '0.2rem 0.5rem', 
                        borderRadius: '50px', 
                        fontSize: isMobile ? '0.7rem' : '0.8rem' 
                      }}>
                        ⭐ {item.rating}
                      </span>
                      <span style={{ backgroundColor: '#f0f0f0', padding: '0.2rem 0.5rem', borderRadius: '50px', fontSize: isMobile ? '0.7rem' : '0.8rem' }}>📝 {item.reviews}</span>
                      <span style={{ backgroundColor: '#f0f0f0', padding: '0.2rem 0.5rem', borderRadius: '50px', fontSize: isMobile ? '0.7rem' : '0.8rem' }}>🛵 {item.deliveryTime}</span>
                    </div>
                    <button style={{
                      backgroundColor: 'transparent',
                      border: '2px solid #3498db',
                      color: '#3498db',
                      padding: isMobile ? '0.4rem 1rem' : '0.5rem 1.5rem',
                      borderRadius: '50px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      width: '100%',
                      fontSize: isMobile ? '0.9rem' : '1rem',
                    }}>Order Now</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      );
    }

    switch(activeTab) {
      case 'hotels':
        return hotels.map(item => (
          <div key={item.id} style={{
            backgroundColor: 'white',
            borderRadius: isMobile ? '12px' : '20px',
            overflow: 'hidden',
            boxShadow: '0 5px 20px rgba(0,0,0,0.05)',
            border: '1px solid #f0f0f0',
          }} className="card-hover">
            <img src={item.image} alt={item.name} style={{ width: '100%', height: isMobile ? '150px' : '200px', objectFit: 'cover' }} />
            <div style={{ padding: isMobile ? '1rem' : '1.5rem' }}>
              <h3 style={{ fontSize: isMobile ? '1rem' : '1.2rem', fontWeight: '600', marginBottom: '0.3rem' }}>{item.name}</h3>
              <p style={{ fontSize: isMobile ? '0.8rem' : '0.9rem', color: '#7f8c8d' }}>📍 {item.location}</p>
              <p style={{ fontSize: isMobile ? '1rem' : '1.1rem', fontWeight: '600', color: '#3498db' }}>{item.price}</p>
              <p style={{ fontSize: isMobile ? '0.8rem' : '0.9rem', color: '#f1c40f' }}>⭐ {item.rating} ({item.reviews} reviews)</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '0.8rem' }}>
                {item.amenities.slice(0, isMobile ? 2 : 4).map((amenity, index) => (
                  <span key={index} style={{ backgroundColor: '#f0f0f0', padding: '0.2rem 0.5rem', borderRadius: '50px', fontSize: isMobile ? '0.7rem' : '0.8rem' }}>{amenity}</span>
                ))}
                {isMobile && item.amenities.length > 2 && (
                  <span style={{ backgroundColor: '#f0f0f0', padding: '0.2rem 0.5rem', borderRadius: '50px', fontSize: '0.7rem' }}>+{item.amenities.length - 2}</span>
                )}
              </div>
              <button style={{
                backgroundColor: 'transparent',
                border: '2px solid #3498db',
                color: '#3498db',
                padding: isMobile ? '0.4rem 1rem' : '0.5rem 1.5rem',
                borderRadius: '50px',
                fontWeight: '600',
                cursor: 'pointer',
                width: '100%',
                fontSize: isMobile ? '0.9rem' : '1rem',
              }}>Book Now</button>
            </div>
          </div>
        ));
      case 'flights':
        return flights.map(item => (
          <div key={item.id} style={{
            backgroundColor: 'white',
            borderRadius: isMobile ? '12px' : '20px',
            overflow: 'hidden',
            boxShadow: '0 5px 20px rgba(0,0,0,0.05)',
            border: '1px solid #f0f0f0',
          }} className="card-hover">
            <img src={item.image} alt={item.airline} style={{ width: '100%', height: isMobile ? '150px' : '200px', objectFit: 'cover' }} />
            <div style={{ padding: isMobile ? '1rem' : '1.5rem' }}>
              <h3 style={{ fontSize: isMobile ? '1rem' : '1.2rem', fontWeight: '600', marginBottom: '0.3rem' }}>{item.airline}</h3>
              <p style={{ fontSize: isMobile ? '0.8rem' : '0.9rem', color: '#7f8c8d' }}>✈️ {item.from} → {item.to}</p>
              <p style={{ fontSize: isMobile ? '1rem' : '1.1rem', fontWeight: '600', color: '#3498db' }}>{item.price}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '0.8rem' }}>
                <span style={{ backgroundColor: '#f0f0f0', padding: '0.2rem 0.5rem', borderRadius: '50px', fontSize: isMobile ? '0.7rem' : '0.8rem' }}>🕒 {item.duration}</span>
                <span style={{ backgroundColor: '#f0f0f0', padding: '0.2rem 0.5rem', borderRadius: '50px', fontSize: isMobile ? '0.7rem' : '0.8rem' }}>{item.stops}</span>
              </div>
              <button style={{
                backgroundColor: 'transparent',
                border: '2px solid #3498db',
                color: '#3498db',
                padding: isMobile ? '0.4rem 1rem' : '0.5rem 1.5rem',
                borderRadius: '50px',
                fontWeight: '600',
                cursor: 'pointer',
                width: '100%',
                fontSize: isMobile ? '0.9rem' : '1rem',
              }}>Book Flight</button>
            </div>
          </div>
        ));
      case 'tickets':
        return tickets.map(item => (
          <div key={item.id} style={{
            backgroundColor: 'white',
            borderRadius: isMobile ? '12px' : '20px',
            overflow: 'hidden',
            boxShadow: '0 5px 20px rgba(0,0,0,0.05)',
            border: '1px solid #f0f0f0',
          }} className="card-hover">
            <img src={item.image} alt={item.name} style={{ width: '100%', height: isMobile ? '150px' : '200px', objectFit: 'cover' }} />
            <div style={{ padding: isMobile ? '1rem' : '1.5rem' }}>
              <h3 style={{ fontSize: isMobile ? '1rem' : '1.2rem', fontWeight: '600', marginBottom: '0.3rem' }}>{item.name}</h3>
              <p style={{ fontSize: isMobile ? '0.8rem' : '0.9rem', color: '#7f8c8d' }}>📍 {item.venue}</p>
              <p style={{ fontSize: isMobile ? '0.8rem' : '0.9rem', color: '#7f8c8d' }}>📅 {item.date}</p>
              <p style={{ fontSize: isMobile ? '1rem' : '1.1rem', fontWeight: '600', color: '#3498db' }}>{item.price}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '0.8rem' }}>
                <span style={{ backgroundColor: '#f0f0f0', padding: '0.2rem 0.5rem', borderRadius: '50px', fontSize: isMobile ? '0.7rem' : '0.8rem' }}>🎭 {item.category}</span>
                <span style={{ backgroundColor: '#f0f0f0', padding: '0.2rem 0.5rem', borderRadius: '50px', fontSize: isMobile ? '0.7rem' : '0.8rem' }}>🎫 {item.availability}</span>
              </div>
              <button style={{
                backgroundColor: 'transparent',
                border: '2px solid #3498db',
                color: '#3498db',
                padding: isMobile ? '0.4rem 1rem' : '0.5rem 1.5rem',
                borderRadius: '50px',
                fontWeight: '600',
                cursor: 'pointer',
                width: '100%',
                fontSize: isMobile ? '0.9rem' : '1rem',
              }}>Get Tickets</button>
            </div>
          </div>
        ));
      default:
        return null;
    }
  };

  return (
    <div style={getResponsiveContainerStyle()}>
      {/* Navigation */}
      <nav style={getNavbarStyle()}>
        <div style={getLogoStyle()}>
          Ajanta Travel<span style={{ color: '#3498db' }}> Services</span>
        </div>
        {isMobile && (
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '1.8rem',
              cursor: 'pointer',
              color: '#2c3e50',
              padding: '0.5rem',
            }}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        )}
        <div style={getNavLinksStyle()}>
          <a href="#" style={{ textDecoration: 'none', color: '#555', fontWeight: '500', fontSize: isMobile ? '1rem' : '1rem' }} className="nav-link">Home</a>
          <a href="#" style={{ textDecoration: 'none', color: '#555', fontWeight: '500', fontSize: isMobile ? '1rem' : '1rem' }} className="nav-link">Hotels</a>
          <a href="#" style={{ textDecoration: 'none', color: '#555', fontWeight: '500', fontSize: isMobile ? '1rem' : '1rem' }} className="nav-link">Flights</a>
          <a href="#" style={{ textDecoration: 'none', color: '#555', fontWeight: '500', fontSize: isMobile ? '1rem' : '1rem' }} className="nav-link">Food</a>
          <a href="#" style={{ textDecoration: 'none', color: '#555', fontWeight: '500', fontSize: isMobile ? '1rem' : '1rem' }} className="nav-link">Events</a>
          <button style={{
            backgroundColor: 'transparent',
            border: '2px solid #3498db',
            color: '#3498db',
            padding: isMobile ? '0.4rem 1rem' : '0.5rem 1.5rem',
            borderRadius: '50px',
            fontWeight: '600',
            cursor: 'pointer',
            width: isMobile ? '100%' : 'auto',
            fontSize: isMobile ? '0.9rem' : '0.95rem',
          }}>Sign Up</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={getHeroStyle()}>
        <div style={{ flex: 1, animation: 'fadeInUp 1s ease-out' }}>
          <h1 style={getHeroTitleStyle()}>
            Your One-Stop<br />Travel Companion
          </h1>
          <p style={{ fontSize: isMobile ? '1rem' : '1.2rem', color: '#7f8c8d', marginBottom: '2rem', lineHeight: 1.6 }}>
            {isMobile 
              ? 'Book hotels, flights, food & events in one place' 
              : 'Book hotels, flights, food delivery, and event tickets\nAll in one place with the best deals guaranteed.'}
          </p>
          <div style={getSearchBoxStyle()}>
            <input 
              type="text" 
              placeholder={isMobile ? "Search..." : "Search destinations, hotels, events..."} 
              style={{
                flex: 1,
                border: 'none',
                padding: isMobile ? '0.8rem 1rem' : '1rem 1.5rem',
                fontSize: isMobile ? '0.9rem' : '1rem',
                outline: 'none',
                borderRadius: isMobile ? '50px' : '60px',
                backgroundColor: 'transparent',
                width: isMobile ? '100%' : 'auto',
              }}
            />
            <button style={{
              backgroundColor: '#3498db',
              color: 'white',
              border: 'none',
              padding: isMobile ? '0.8rem 1rem' : '1rem 2rem',
              borderRadius: '60px',
              fontSize: isMobile ? '0.9rem' : '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              width: isMobile ? '100%' : 'auto',
            }}>Search</button>
          </div>
        </div>
        {!isMobile && (
          <div style={{ flex: 1, borderRadius: '20px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', animation: 'fadeInRight 1s ease-out' }}>
            <img 
              src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
              alt="Travel experience" 
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        )}
      </section>

      {/* Services Section */}
      <section 
        id="services" 
        data-section="services"
        style={{ padding: isMobile ? '3rem 4%' : '5rem 5%', backgroundColor: '#ffffff' }}
      >
        <h2 style={{ textAlign: 'center', fontSize: isMobile ? '1.8rem' : '2.5rem', fontWeight: '700', color: '#2c3e50', marginBottom: '0.5rem' }}>
          Our Premium Services
        </h2>
        <p style={{ textAlign: 'center', color: '#7f8c8d', fontSize: isMobile ? '0.9rem' : '1.1rem', marginBottom: '2rem' }}>
          Everything you need for the perfect journey
        </p>
        <div style={getServicesGridStyle()}>
          {[
            { icon: '🏨', title: 'Hotel Booking', desc: '500+ luxury hotels worldwide' },
            { icon: '✈️', title: 'Flight Tickets', desc: 'Best prices on 1000+ flights' },
            { icon: '🍽️', title: 'Food Delivery', desc: '10,000+ top restaurants' },
            { icon: '🎫', title: 'Event Tickets', desc: '50,000+ events yearly' },
          ].map((service, index) => (
            <div 
              key={index}
              style={{
                backgroundColor: '#f8f9fa',
                padding: isMobile ? '1.5rem' : '2rem',
                borderRadius: '20px',
                textAlign: 'center',
                border: '1px solid #eef2f6',
                opacity: visibleSections['services'] ? 1 : 0,
                transform: visibleSections['services'] ? 'translateY(0)' : 'translateY(50px)',
                transition: `opacity 0.6s ease, transform 0.6s ease`,
              }}
              className="service-card"
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#3498db' }} className="service-icon">{service.icon}</div>
              <h3 style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: '600', marginBottom: '0.5rem', color: '#2c3e50' }}>{service.title}</h3>
              <p style={{ color: '#7f8c8d', fontSize: isMobile ? '0.8rem' : '0.95rem' }}>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Category Tabs and Content */}
      <section 
        id="content" 
        data-section="content"
        style={{ padding: isMobile ? '1rem 4% 3rem' : '2rem 5% 5rem' }}
      >
        <h2 style={{ textAlign: 'center', fontSize: isMobile ? '1.8rem' : '2.5rem', fontWeight: '700', color: '#2c3e50', marginBottom: '0.5rem' }}>
          Featured Experiences
        </h2>
        <p style={{ textAlign: 'center', color: '#7f8c8d', fontSize: isMobile ? '0.9rem' : '1.1rem', marginBottom: '1.5rem' }}>
          Discover our hand-picked selections
        </p>
        
        <div style={getCategoryTabsStyle()}>
          <button style={getCategoryTabStyle('hotels')} onClick={() => setActiveTab('hotels')}>🏨 Hotels</button>
          <button style={getCategoryTabStyle('flights')} onClick={() => setActiveTab('flights')}>✈️ Flights</button>
          <button style={getCategoryTabStyle('food')} onClick={() => setActiveTab('food')}>🍽️ Food</button>
          <button style={getCategoryTabStyle('tickets')} onClick={() => setActiveTab('tickets')}>🎫 Events</button>
        </div>

        <div style={activeTab === 'food' ? {} : getContentGridStyle()}>
          {renderContent()}
        </div>
      </section>

      {/* Stats Section */}
      <section 
        id="stats" 
        data-section="stats"
        style={{ padding: isMobile ? '3rem 4%' : '5rem 5%', backgroundColor: '#f8f9fa' }}
      >
        <div style={getStatsGridStyle()}>
          {[
            { number: '500+', label: 'Luxury Hotels' },
            { number: '1,000+', label: 'Daily Flights' },
            { number: '10K+', label: 'Restaurants' },
            { number: '50K+', label: 'Events Yearly' },
          ].map((stat, index) => (
            <div key={index} style={getStatItemStyle(index)}>
              <div style={getStatNumberStyle()}>{stat.number}</div>
              <div style={{ color: '#7f8c8d', fontSize: isMobile ? '0.9rem' : '1rem' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section 
        id="newsletter" 
        data-section="newsletter"
        style={{ padding: isMobile ? '2rem 4%' : '4rem 5%', backgroundColor: 'white', textAlign: 'center', borderTop: '1px solid #f0f0f0' }}
      >
        <div style={{ maxWidth: isMobile ? '100%' : '500px', margin: '0 auto' }}>
          <h2 style={{ fontSize: isMobile ? '1.6rem' : '2rem', fontWeight: '700', color: '#2c3e50', marginBottom: '0.5rem' }}>
            Get Exclusive Deals
          </h2>
          <p style={{ color: '#7f8c8d', marginBottom: '1.5rem', fontSize: isMobile ? '0.9rem' : '1rem' }}>
            Subscribe for special offers and travel inspiration
          </p>
          <div style={getNewsletterFormStyle()}>
            <input 
              type="email" 
              placeholder="Your email" 
              style={{
                flex: 1,
                padding: '1rem',
                border: '2px solid #f0f0f0',
                borderRadius: '10px',
                fontSize: isMobile ? '0.9rem' : '1rem',
                outline: 'none',
                width: isMobile ? '100%' : 'auto',
              }}
            />
            <button style={{
              backgroundColor: '#3498db',
              color: 'white',
              border: 'none',
              padding: isMobile ? '1rem' : '1rem 2rem',
              borderRadius: '10px',
              fontSize: isMobile ? '0.9rem' : '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              width: isMobile ? '100%' : 'auto',
            }}>Subscribe</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: '#2c3e50', color: 'white', padding: isMobile ? '2rem 4% 1rem' : '4rem 5% 2rem' }}>
        <div style={getFooterGridStyle()}>
          <div>
            <h3 style={{ fontSize: isMobile ? '1.1rem' : '1.2rem', fontWeight: '600', marginBottom: '1rem' }}>TravelEase</h3>
            <p style={{ color: '#bdc3c7', lineHeight: 1.6, fontSize: isMobile ? '0.9rem' : '1rem' }}>
              Your complete travel companion.
            </p>
          </div>
          <div>
            <h3 style={{ fontSize: isMobile ? '1.1rem' : '1.2rem', fontWeight: '600', marginBottom: '1rem' }}>Quick Links</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li><a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', fontSize: isMobile ? '0.9rem' : '0.95rem', display: 'block', marginBottom: '0.5rem' }}>About Us</a></li>
              <li><a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', fontSize: isMobile ? '0.9rem' : '0.95rem', display: 'block', marginBottom: '0.5rem' }}>Contact</a></li>
              <li><a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', fontSize: isMobile ? '0.9rem' : '0.95rem', display: 'block', marginBottom: '0.5rem' }}>Privacy</a></li>
            </ul>
          </div>
          <div>
            <h3 style={{ fontSize: isMobile ? '1.1rem' : '1.2rem', fontWeight: '600', marginBottom: '1rem' }}>Services</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li><a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', fontSize: isMobile ? '0.9rem' : '0.95rem', display: 'block', marginBottom: '0.5rem' }}>Hotels</a></li>
              <li><a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', fontSize: isMobile ? '0.9rem' : '0.95rem', display: 'block', marginBottom: '0.5rem' }}>Flights</a></li>
              <li><a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', fontSize: isMobile ? '0.9rem' : '0.95rem', display: 'block', marginBottom: '0.5rem' }}>Food</a></li>
            </ul>
          </div>
          <div>
            <h3 style={{ fontSize: isMobile ? '1.1rem' : '1.2rem', fontWeight: '600', marginBottom: '1rem' }}>Contact</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ color: '#bdc3c7', fontSize: isMobile ? '0.9rem' : '0.95rem', marginBottom: '0.5rem' }}>📞 +1 234 567 890</li>
              <li style={{ color: '#bdc3c7', fontSize: isMobile ? '0.9rem' : '0.95rem', marginBottom: '0.5rem' }}>✉️ info@travelease.com</li>
            </ul>
          </div>
        </div>
        <div style={{ textAlign: 'center', paddingTop: '1.5rem', borderTop: '1px solid #34495e', color: '#bdc3c7', fontSize: isMobile ? '0.8rem' : '0.9rem' }}>
          © 2024 TravelEase. All rights reserved.
        </div>
      </footer>
      <div></div>
    </div>
  );
};

export default App;   