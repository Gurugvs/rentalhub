const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const User = require('./models/User');
const Property = require('./models/Property');
const Inquiry = require('./models/Inquiry');
const Favorite = require('./models/Favorite');

dotenv.config({ path: path.join(__dirname, '../.env') });

const sampleUsers = [
  {
    name: 'Karthik Ramanathan (Admin)',
    email: 'admin@rentalhub.com',
    phone: '+91 98401 23456',
    password: 'password123',
    role: 'admin',
    isVerified: true,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
    bio: 'Chief Platform Administrator managing verified rental properties across Tamil Nadu.',
  },
  {
    name: 'Sundar Rajan (Owner)',
    email: 'owner@rentalhub.com',
    phone: '+91 98840 11223',
    password: 'password123',
    role: 'owner',
    isVerified: true,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    bio: 'Real estate investor offering premium flats, penthouses, and gated community villas in Chennai and Coimbatore.',
  },
  {
    name: 'Meenakshi Sundaram (Owner)',
    email: 'owner2@rentalhub.com',
    phone: '+91 94433 55667',
    password: 'password123',
    role: 'owner',
    isVerified: true,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    bio: 'Professional homeowner hosting heritage houses and scenic villas in Madurai, Trichy, Salem, and Ooty.',
  },
  {
    name: 'Ananya Murugan (Client)',
    email: 'client@rentalhub.com',
    phone: '+91 97910 88990',
    password: 'password123',
    role: 'client',
    isVerified: true,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
    bio: 'Senior software developer at OMR IT corridor searching for family-friendly 2-3 BHK apartments in Chennai.',
  },
  {
    name: 'Arvind Swaminathan (Client)',
    email: 'client2@rentalhub.com',
    phone: '+91 98422 66778',
    password: 'password123',
    role: 'client',
    isVerified: true,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    bio: 'Product manager relocating to Coimbatore seeking independent houses and modern apartments.',
  },
];

const samplePropertiesData = [
  {
    title: 'Skyline Grand 3 BHK Sea-View Penthouse in Besant Nagar',
    description:
      'Experience breath-taking Bay of Bengal ocean views from this high-floor sea-facing penthouse near Elliot Beach, Besant Nagar. Features Italian marble flooring, floor-to-ceiling acoustic glass windows, smart home lighting, European modular kitchen with built-in Bosch appliances, private wrap-around terrace balcony, and dual covered car parking.',
    propertyType: 'Penthouse',
    bhk: '3 BHK',
    furnishedStatus: 'Fully-Furnished',
    bedrooms: 3,
    bathrooms: 3,
    kitchen: 1,
    hall: 1,
    parking: 'Covered Reserved',
    areaSqFt: 2400,
    rent: 85000,
    deposit: 300000,
    maintenance: 6000,
    amenities: [
      'Wi-Fi',
      'AC',
      'Lift',
      'CCTV',
      'Swimming Pool',
      'Gym',
      'Power Backup',
      'Water Supply',
      'Security',
      'Club House',
      'Balcony',
    ],
    address: '4th Seaward Road, Valmiki Nagar, Besant Nagar',
    city: 'Chennai',
    state: 'Tamil Nadu',
    pincode: '600041',
    mapLocation: {
      lat: 12.983,
      lng: 80.2594,
      addressString: 'Besant Nagar, Chennai, Tamil Nadu 600041',
    },
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
    ],
    video: 'https://assets.mixkit.co/videos/preview/mixkit-living-room-in-a-luxury-apartment-43093-large.mp4',
    floorPlan: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
    virtualTour: 'https://my.matterport.com/show/?m=sampletour360chennai',
    status: 'available',
    approvalStatus: 'approved',
    featured: true,
    viewsCount: 1840,
  },
  {
    title: 'Modern 3 BHK Luxury Apartment in OMR IT Corridor',
    description:
      'Strategically located along Rajiv Gandhi Salai (OMR) in Sholinganallur, right next to ELCOT SEZ, Tidel Park corridor, and top multinational tech campuses. Gated township with olympic swimming pool, indoor badminton court, high-speed fiber internet, 100% DG power backup, piped gas, and 24/7 security.',
    propertyType: 'Apartment',
    bhk: '3 BHK',
    furnishedStatus: 'Semi-Furnished',
    bedrooms: 3,
    bathrooms: 3,
    kitchen: 1,
    hall: 1,
    parking: 'Bike & Car',
    areaSqFt: 1750,
    rent: 46000,
    deposit: 150000,
    maintenance: 4000,
    amenities: [
      'Wi-Fi',
      'AC',
      'Lift',
      'CCTV',
      'Swimming Pool',
      'Gym',
      'Garden',
      'Water Supply',
      'Power Backup',
      'Security',
      'Club House',
      'Parking',
    ],
    address: 'Tower 8, Olympia Opaline, Rajiv Gandhi Salai, Sholinganallur',
    city: 'Chennai',
    state: 'Tamil Nadu',
    pincode: '600119',
    mapLocation: {
      lat: 12.901,
      lng: 80.2279,
      addressString: 'OMR Sholinganallur, Chennai, Tamil Nadu 600119',
    },
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    ],
    video: 'https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-interior-view-43096-large.mp4',
    floorPlan: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    virtualTour: '',
    status: 'available',
    approvalStatus: 'approved',
    featured: true,
    viewsCount: 1420,
  },
  {
    title: 'Serene 4 BHK Independent Luxury Villa in RS Puram',
    description:
      'Prestigious independent gated villa nestled in the tranquil avenues of RS Puram, Coimbatore. Features manicured private lawn, solid teakwood double doors, high-ceiling formal living room, modular island kitchen, solar water heater, private master terrace, and EV charger point in the garage.',
    propertyType: 'Villa',
    bhk: '4 BHK',
    furnishedStatus: 'Fully-Furnished',
    bedrooms: 4,
    bathrooms: 4,
    kitchen: 1,
    hall: 2,
    parking: 'Covered Reserved',
    areaSqFt: 3200,
    rent: 65000,
    deposit: 200000,
    maintenance: 4500,
    amenities: [
      'Wi-Fi',
      'AC',
      'CCTV',
      'Garden',
      'Gym',
      'Water Supply',
      'Power Backup',
      'Security',
      'Swimming Pool',
      'Pet Friendly',
      'Club House',
    ],
    address: 'Villa 12, West Club Road, Near DB Road, RS Puram',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    pincode: '641002',
    mapLocation: {
      lat: 11.0086,
      lng: 76.9515,
      addressString: 'RS Puram, Coimbatore, Tamil Nadu 641002',
    },
    images: [
      'https://images.unsplash.com/photo-161397725363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
    ],
    video: 'https://assets.mixkit.co/videos/preview/mixkit-kitchen-and-dining-room-in-modern-house-43094-large.mp4',
    floorPlan: '',
    virtualTour: 'https://my.matterport.com/show/?m=sampletour360coimbatore',
    status: 'available',
    approvalStatus: 'approved',
    featured: true,
    viewsCount: 2150,
  },
  {
    title: 'Elegant 2 BHK Designer Flat in Anna Nagar West',
    description:
      'Charming sunlit 2 BHK apartment in prime Anna Nagar West, walking distance to VR Mall and Metro Station. Finished with vitrified tile flooring, premium electrical fittings, modern bathrooms, private balcony overlooking tree-lined avenues, and reserved car parking.',
    propertyType: 'Apartment',
    bhk: '2 BHK',
    furnishedStatus: 'Semi-Furnished',
    bedrooms: 2,
    bathrooms: 2,
    kitchen: 1,
    hall: 1,
    parking: 'Car Only',
    areaSqFt: 1300,
    rent: 36000,
    deposit: 120000,
    maintenance: 2500,
    amenities: [
      'Wi-Fi',
      'AC',
      'Lift',
      'CCTV',
      'Water Supply',
      'Power Backup',
      'Security',
      'Balcony',
      'Parking',
    ],
    address: '18th Main Road, Anna Nagar West Extension',
    city: 'Chennai',
    state: 'Tamil Nadu',
    pincode: '600101',
    mapLocation: {
      lat: 13.0878,
      lng: 80.2088,
      addressString: 'Anna Nagar West, Chennai, Tamil Nadu 600101',
    },
    images: [
      'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?auto=format&fit=crop&w=1200&q=80',
    ],
    video: 'https://assets.mixkit.co/videos/preview/mixkit-bright-kitchen-in-an-apartment-43095-large.mp4',
    floorPlan: '',
    virtualTour: '',
    status: 'available',
    approvalStatus: 'approved',
    featured: false,
    viewsCount: 980,
  },
  {
    title: 'Spacious 3 BHK Independent House in KK Nagar',
    description:
      'Immaculate contemporary home in upscale KK Nagar, Madurai, near High Court Bench and Mattuthavani. Spacious airy living room, separate dining area, covered car porch, borewell & municipal water connection, and private open terrace.',
    propertyType: 'Independent House',
    bhk: '3 BHK',
    furnishedStatus: 'Semi-Furnished',
    bedrooms: 3,
    bathrooms: 3,
    kitchen: 1,
    hall: 1,
    parking: 'Covered Reserved',
    areaSqFt: 2200,
    rent: 32000,
    deposit: 100000,
    maintenance: 1800,
    amenities: [
      'Wi-Fi',
      'AC',
      'CCTV',
      'Garden',
      'Water Supply',
      'Power Backup',
      'Security',
      'Parking',
      'Pet Friendly',
    ],
    address: 'Plot 45, 80 Feet Road, Near Mattuthavani, KK Nagar',
    city: 'Madurai',
    state: 'Tamil Nadu',
    pincode: '625020',
    mapLocation: {
      lat: 9.9392,
      lng: 78.1487,
      addressString: 'KK Nagar, Madurai, Tamil Nadu 625020',
    },
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80',
    ],
    video: 'https://assets.mixkit.co/videos/preview/mixkit-cozy-living-room-with-large-windows-43097-large.mp4',
    floorPlan: '',
    virtualTour: '',
    status: 'available',
    approvalStatus: 'approved',
    featured: true,
    viewsCount: 1350,
  },
  {
    title: 'Modern 2 BHK Apartment in Saravanampatti IT SEZ',
    description:
      'Ideal for IT professionals working along Sathy Road, CHIL SEZ, and Tidel Park Coimbatore. Includes modular kitchen with chimney, solar water heater, dedicated covered parking, club facilities, and round-the-clock water supply.',
    propertyType: 'Apartment',
    bhk: '2 BHK',
    furnishedStatus: 'Fully-Furnished',
    bedrooms: 2,
    bathrooms: 2,
    kitchen: 1,
    hall: 1,
    parking: 'Bike & Car',
    areaSqFt: 1150,
    rent: 24000,
    deposit: 75000,
    maintenance: 2000,
    amenities: [
      'Wi-Fi',
      'AC',
      'Lift',
      'CCTV',
      'Gym',
      'Power Backup',
      'Water Supply',
      'Security',
      'Balcony',
    ],
    address: 'Green Meadows, Sathy Main Road, Saravanampatti',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    pincode: '641035',
    mapLocation: {
      lat: 11.0797,
      lng: 76.9997,
      addressString: 'Saravanampatti, Coimbatore, Tamil Nadu 641035',
    },
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80',
    ],
    video: 'https://assets.mixkit.co/videos/preview/mixkit-living-room-in-a-modern-apartment-43098-large.mp4',
    floorPlan: '',
    virtualTour: '',
    status: 'available',
    approvalStatus: 'approved',
    featured: false,
    viewsCount: 840,
  },
  {
    title: 'Spacious 3 BHK Family Home in Thillai Nagar',
    description:
      'Centrally situated in Tiruchirappalli’s most sought-after residential neighborhood. Features large ventilated bedrooms, modular kitchen cabinets, broad sit-out balcony, 24/7 Kaveri river water connection, and proximity to leading schools & hospitals.',
    propertyType: 'Apartment',
    bhk: '3 BHK',
    furnishedStatus: 'Semi-Furnished',
    bedrooms: 3,
    bathrooms: 3,
    kitchen: 1,
    hall: 1,
    parking: 'Covered Reserved',
    areaSqFt: 1600,
    rent: 28000,
    deposit: 90000,
    maintenance: 2200,
    amenities: [
      'Wi-Fi',
      'AC',
      'Lift',
      'CCTV',
      'Water Supply',
      'Power Backup',
      'Security',
      'Balcony',
      'Parking',
    ],
    address: '11th Cross West, Main Road, Thillai Nagar',
    city: 'Tiruchirappalli',
    state: 'Tamil Nadu',
    pincode: '620018',
    mapLocation: {
      lat: 10.8285,
      lng: 78.6856,
      addressString: 'Thillai Nagar, Tiruchirappalli, Tamil Nadu 620018',
    },
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80',
    ],
    video: 'https://assets.mixkit.co/videos/preview/mixkit-white-modern-kitchen-with-wooden-details-43099-large.mp4',
    floorPlan: '',
    virtualTour: '',
    status: 'available',
    approvalStatus: 'approved',
    featured: false,
    viewsCount: 1100,
  },
  {
    title: 'Scenic 2 BHK Heritage Mountain Cottage in Fernhill',
    description:
      'Charming British-era inspired mountain cottage in Fernhill, Ooty (Nilgiris). Surrounded by pine trees and tea gardens, this home offers an authentic wood fireplace, wooden rafters, panoramic valley views, private garden sit-out, and peaceful serenity.',
    propertyType: 'Villa',
    bhk: '2 BHK',
    furnishedStatus: 'Fully-Furnished',
    bedrooms: 2,
    bathrooms: 2,
    kitchen: 1,
    hall: 1,
    parking: 'Car Only',
    areaSqFt: 1400,
    rent: 42000,
    deposit: 120000,
    maintenance: 2500,
    amenities: [
      'Wi-Fi',
      'Garden',
      'CCTV',
      'Water Supply',
      'Power Backup',
      'Security',
      'Pet Friendly',
      'Parking',
    ],
    address: 'Fernhill Palace Road, Upper Ooty',
    city: 'Ooty',
    state: 'Tamil Nadu',
    pincode: '643004',
    mapLocation: {
      lat: 11.3965,
      lng: 76.689,
      addressString: 'Fernhill, Ooty, The Nilgiris, Tamil Nadu 643004',
    },
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
    ],
    video: 'https://assets.mixkit.co/videos/preview/mixkit-dining-room-and-living-room-of-a-house-43100-large.mp4',
    floorPlan: '',
    virtualTour: '',
    status: 'reserved',
    approvalStatus: 'approved',
    featured: true,
    viewsCount: 1650,
  },
  {
    title: 'Modern 3 BHK Duplex House in Fairlands',
    description:
      'Architect-designed 3 BHK duplex home in upscale Fairlands, Salem. Equipped with imported granite flooring, modular open-kitchen, private covered parking, solar power backup, and close access to Salem Junction & 5 Roads.',
    propertyType: 'Duplex',
    bhk: '3 BHK',
    furnishedStatus: 'Semi-Furnished',
    bedrooms: 3,
    bathrooms: 3,
    kitchen: 1,
    hall: 2,
    parking: 'Covered Reserved',
    areaSqFt: 1850,
    rent: 26000,
    deposit: 80000,
    maintenance: 1500,
    amenities: [
      'Wi-Fi',
      'AC',
      'CCTV',
      'Garden',
      'Water Supply',
      'Power Backup',
      'Security',
      'Parking',
      'Balcony',
    ],
    address: 'Brindavan Road, 5 Roads Junction, Fairlands',
    city: 'Salem',
    state: 'Tamil Nadu',
    pincode: '636016',
    mapLocation: {
      lat: 11.6738,
      lng: 78.146,
      addressString: 'Fairlands, Salem, Tamil Nadu 636016',
    },
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
    ],
    video: 'https://assets.mixkit.co/videos/preview/mixkit-living-room-in-a-luxury-apartment-43093-large.mp4',
    floorPlan: '',
    virtualTour: '',
    status: 'available',
    approvalStatus: 'approved',
    featured: false,
    viewsCount: 720,
  },
  {
    title: 'Cozy Designer Studio Apartment near VIT Katpadi',
    description:
      'Compact, well-furnished studio apartment tailored for students, faculty, or young professionals near VIT University and Katpadi Junction. Comes with study workstation, air conditioner, microwave, induction stove, and high-speed Wi-Fi.',
    propertyType: 'Studio',
    bhk: '1 RK',
    furnishedStatus: 'Fully-Furnished',
    bedrooms: 1,
    bathrooms: 1,
    kitchen: 1,
    hall: 0,
    parking: 'Bike Only',
    areaSqFt: 480,
    rent: 14000,
    deposit: 40000,
    maintenance: 1200,
    amenities: [
      'Wi-Fi',
      'AC',
      'Lift',
      'CCTV',
      'Water Supply',
      'Power Backup',
      'Security',
    ],
    address: 'Chittoor Main Road, Near VIT Campus, Katpadi',
    city: 'Vellore',
    state: 'Tamil Nadu',
    pincode: '632014',
    mapLocation: {
      lat: 12.9698,
      lng: 79.1559,
      addressString: 'Katpadi, Vellore, Tamil Nadu 632014',
    },
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=80',
    ],
    video: 'https://assets.mixkit.co/videos/preview/mixkit-living-room-in-a-modern-apartment-43098-large.mp4',
    floorPlan: '',
    virtualTour: '',
    status: 'available',
    approvalStatus: 'approved',
    featured: false,
    viewsCount: 650,
  },
];

const seedDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/rental_management';
    await mongoose.connect(mongoURI);
    console.log(`[Seed] Connected to MongoDB: ${mongoURI}`);

    // Clear existing collections
    await User.deleteMany({});
    await Property.deleteMany({});
    await Inquiry.deleteMany({});
    await Favorite.deleteMany({});
    console.log('[Seed] Cleared existing data.');

    // Create users (using save() to trigger bcrypt password hashing)
    const createdUsers = [];
    for (const userData of sampleUsers) {
      const user = new User(userData);
      await user.save();
      createdUsers.push(user);
    }
    console.log(`[Seed] Created ${createdUsers.length} Tamil Nadu users with hashed credentials.`);

    const owner1 = createdUsers.find((u) => u.email === 'owner@rentalhub.com');
    const owner2 = createdUsers.find((u) => u.email === 'owner2@rentalhub.com');
    const client1 = createdUsers.find((u) => u.email === 'client@rentalhub.com');
    const client2 = createdUsers.find((u) => u.email === 'client2@rentalhub.com');

    // Create properties
    const createdProperties = [];
    for (let i = 0; i < samplePropertiesData.length; i++) {
      const propData = { ...samplePropertiesData[i] };
      propData.ownerId = i % 2 === 0 ? owner1._id : owner2._id;
      const prop = await Property.create(propData);
      createdProperties.push(prop);
    }
    console.log(`[Seed] Created ${createdProperties.length} realistic Tamil Nadu properties with photos and maps.`);

    // Create Sample Inquiries
    const sampleInquiries = [
      {
        propertyId: createdProperties[0]._id,
        ownerId: createdProperties[0].ownerId,
        clientId: client1._id,
        clientName: client1.name,
        clientEmail: client1.email,
        clientPhone: client1.phone,
        message: 'Hi Sundar, my family and I are interested in viewing this Besant Nagar sea-view penthouse this Saturday morning.',
        visitDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        status: 'pending',
      },
      {
        propertyId: createdProperties[1]._id,
        ownerId: createdProperties[1].ownerId,
        clientId: client1._id,
        clientName: client1.name,
        clientEmail: client1.email,
        clientPhone: client1.phone,
        message: 'Looking to move in next month near OMR Sholinganallur. Would love to schedule an evening house tour.',
        visitDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
        status: 'accepted',
        ownerNotes: 'Confirmed visit for Saturday 5:30 PM. Society gate security has been notified.',
      },
      {
        propertyId: createdProperties[2]._id,
        ownerId: createdProperties[2].ownerId,
        clientId: client2._id,
        clientName: client2.name,
        clientEmail: client2.email,
        clientPhone: client2.phone,
        message: 'Inquiring regarding lease terms and parking details for the RS Puram villa in Coimbatore.',
        visitDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        status: 'pending',
      },
    ];

    await Inquiry.create(sampleInquiries);
    console.log(`[Seed] Created ${sampleInquiries.length} sample inquiries and visit schedules.`);

    // Create Sample Favorites
    await Favorite.create([
      { clientId: client1._id, propertyId: createdProperties[0]._id },
      { clientId: client1._id, propertyId: createdProperties[1]._id },
      { clientId: client2._id, propertyId: createdProperties[2]._id },
    ]);
    console.log('[Seed] Created sample favorites for client.');

    console.log('\n================ TAMIL NADU SEED SUMMARY ================');
    console.log('✅ Admin:  admin@rentalhub.com  / password123 (Karthik Ramanathan)');
    console.log('✅ Owner:  owner@rentalhub.com  / password123 (Sundar Rajan)');
    console.log('✅ Owner2: owner2@rentalhub.com / password123 (Meenakshi Sundaram)');
    console.log('✅ Client: client@rentalhub.com / password123 (Ananya Murugan)');
    console.log('✅ Client2: client2@rentalhub.com / password123 (Arvind Swaminathan)');
    console.log('🏙️ Cities: Chennai, Coimbatore, Madurai, Trichy, Salem, Ooty, Vellore');
    console.log('=========================================================\n');

    process.exit(0);
  } catch (err) {
    console.error('[Seed Error]:', err);
    process.exit(1);
  }
};

if (require.main === module) {
  seedDB();
}

module.exports = seedDB;
