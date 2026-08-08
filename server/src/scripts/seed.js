import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import User from '../models/User.js';
import Property from '../models/Property.js';
import Enquiry from '../models/Enquiry.js';

dotenv.config();

const run = async () => {
  await connectDB();

  await Promise.all([User.deleteMany({}), Property.deleteMany({}), Enquiry.deleteMany({})]);

  const admin = await User.create({
    name: 'Admin User',
    email: process.env.SEED_ADMIN_EMAIL || 'admin@rentalhub.dev',
    password: process.env.SEED_ADMIN_PASSWORD || 'Admin@123',
    role: 'admin',
    isVerified: true,
  });

  const clients = await User.insertMany(
    Array.from({ length: 3 }).map((_, i) => ({
      name: `Client ${i + 1}`,
      email: `client${i + 1}@rentalhub.dev`,
      password: 'Password@123',
      role: 'client',
      isVerified: true,
    })),
  );

  const owners = await User.insertMany(
    Array.from({ length: 3 }).map((_, i) => ({
      name: `Owner ${i + 1}`,
      email: `owner${i + 1}@rentalhub.dev`,
      password: 'Password@123',
      role: 'owner',
      isVerified: true,
    })),
  );

  const properties = await Property.insertMany(
    Array.from({ length: 10 }).map((_, i) => ({
      owner: owners[i % owners.length]._id,
      title: `Sample Apartment ${i + 1}`,
      description: 'Modern rental property with all essential amenities.',
      rent: 800 + i * 100,
      location: ['Downtown', 'Riverside', 'Uptown'][i % 3],
      city: 'Metro City',
      address: `${100 + i} Main Street`,
      propertyType: ['Apartment', 'House', 'Studio'][i % 3],
      bedrooms: (i % 4) + 1,
      bathrooms: (i % 3) + 1,
      area: 600 + i * 20,
      furnishing: ['furnished', 'semi-furnished', 'unfurnished'][i % 3],
      parking: i % 2 === 0,
      facilities: ['WiFi', 'Security', 'Gym'],
      images: [{ url: `https://placehold.co/1200x800?text=Property+${i + 1}`, publicId: `seed-${i + 1}` }],
      status: i % 4 === 0 ? 'pending' : 'approved',
      availability: i % 5 === 0 ? 'unavailable' : 'available',
    })),
  );

  await Enquiry.insertMany(
    properties.slice(0, 5).map((property, i) => ({
      client: clients[i % clients.length]._id,
      owner: property.owner,
      property: property._id,
      clientName: clients[i % clients.length].name,
      clientEmail: clients[i % clients.length].email,
      clientPhone: `900000000${i}`,
      message: 'Interested in scheduling a visit.',
      status: 'new',
    })),
  );

  console.log('Seed complete. Admin email:', process.env.SEED_ADMIN_EMAIL || 'admin@rentalhub.dev');
  console.log('Set SEED_ADMIN_PASSWORD in environment before seeding for non-default credentials.');

  await mongoose.connection.close();
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
