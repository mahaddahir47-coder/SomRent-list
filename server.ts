import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

// Import Types and Seed Data
import { Listing, Inquiry, Application } from './src/types';
import {
  cities as seedCities,
  districts as seedDistricts,
  amenities as seedAmenities,
  properties as seedProperties,
  units as seedUnits,
  listings as seedListings,
  sampleInquiries,
  sampleApplications
} from './src/seedData';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Define DB file path
  const DB_FILE = path.join(process.cwd(), 'db.json');

  // Initialize DB Structure
  interface DB {
    listings: Listing[];
    inquiries: Inquiry[];
    applications: Application[];
  }

  let db: DB = {
    listings: [],
    inquiries: [],
    applications: []
  };

  // Seed / Load database
  function loadDatabase() {
    if (fs.existsSync(DB_FILE)) {
      try {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        db = JSON.parse(raw);
        console.log(`Database loaded successfully from ${DB_FILE}. Found ${db.listings.length} listings.`);
      } catch (err) {
        console.error('Error reading database, resetting to seed data:', err);
        resetToSeed();
      }
    } else {
      resetToSeed();
    }
  }

  function saveDatabase() {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
    } catch (err) {
      console.error('Failed to save database:', err);
    }
  }

  function resetToSeed() {
    db = {
      listings: [...seedListings],
      inquiries: [...sampleInquiries],
      applications: [...sampleApplications]
    };
    saveDatabase();
    console.log('Database initialized with seeded demo data.');
  }

  // Load initially
  loadDatabase();

  // API Endpoints: Cities, Districts, Amenities constant data
  app.get('/api/cities', (req, res) => {
    res.json(seedCities);
  });

  app.get('/api/districts', (req, res) => {
    res.json(seedDistricts);
  });

  app.get('/api/amenities', (req, res) => {
    res.json(seedAmenities);
  });

  app.get('/api/properties', (req, res) => {
    res.json(seedProperties);
  });

  app.get('/api/units', (req, res) => {
    res.json(seedUnits);
  });

  // Reset database endpoint
  app.post('/api/reset-db', (req, res) => {
    resetToSeed();
    res.json({ message: 'Database reset successfully to loaded seed metrics.', db });
  });

  // GET All Listings with optional server-side filter and query search
  app.get('/api/listings', (req, res) => {
    const {
      cityId,
      districtId,
      propertyType,
      minPrice,
      maxPrice,
      bedrooms,
      furnished,
      searchQuery,
      sort,
      includeAll // Check if we want to show pending/rented for admin or debug purposes
    } = req.query;

    let filtered = [...db.listings];

    // Business rule: Only show AVAILABLE listings publicly, unless explicitly bypassing
    if (includeAll !== 'true') {
      filtered = filtered.filter(l => l.status === 'available');
    }

    // Apply filter conditions
    if (cityId && cityId !== 'all') {
      filtered = filtered.filter(l => l.cityId === cityId);
    }

    if (districtId && districtId !== 'all') {
      filtered = filtered.filter(l => l.districtId === districtId);
    }

    if (propertyType && propertyType !== 'all') {
      filtered = filtered.filter(l => l.propertyType === propertyType);
    }

    if (minPrice) {
      const min = parseInt(minPrice as string, 10);
      if (!isNaN(min)) {
        filtered = filtered.filter(l => l.pricePerMonth >= min);
      }
    }

    if (maxPrice) {
      const max = parseInt(maxPrice as string, 10);
      if (!isNaN(max)) {
        filtered = filtered.filter(l => l.pricePerMonth <= max);
      }
    }

    if (bedrooms && bedrooms !== 'any') {
      const beds = parseInt(bedrooms as string, 10);
      if (!isNaN(beds)) {
        // Handle 4+ case easily:
        if (beds === 4) {
          filtered = filtered.filter(l => l.bedrooms >= 4);
        } else {
          filtered = filtered.filter(l => l.bedrooms === beds);
        }
      }
    }

    if (furnished && furnished !== 'any') {
      const isFurnished = furnished === 'true';
      filtered = filtered.filter(l => l.furnished === isFurnished);
    }

    // Search query matches title or description
    if (searchQuery) {
      const q = (searchQuery as string).toLowerCase().trim();
      filtered = filtered.filter(l => {
        const titleEn = (l.title_en || '').toLowerCase();
        const titleSo = (l.title_so || '').toLowerCase();
        const descEn = (l.description_en || '').toLowerCase();
        const descSo = (l.description_so || '').toLowerCase();
        return titleEn.includes(q) || titleSo.includes(q) || descEn.includes(q) || descSo.includes(q);
      });
    }

    // Sorting
    if (sort === 'price-asc') {
      filtered.sort((a, b) => a.pricePerMonth - b.pricePerMonth);
    } else if (sort === 'price-desc') {
      filtered.sort((a, b) => b.pricePerMonth - a.pricePerMonth);
    } else if (sort === 'featured') {
      // Featured first, then newest
      filtered.sort((a, b) => {
        if (a.isFeatured && !b.isFeatured) return -1;
        if (!a.isFeatured && b.isFeatured) return 1;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
    } else {
      // Default: newest
      filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    res.json(filtered);
  });

  // GET Single Listing by ID
  app.get('/api/listings/:id', (req, res) => {
    const listing = db.listings.find(l => l.id === req.params.id);
    if (!listing) {
      res.status(404).json({ error: 'Listing not found' });
      return;
    }
    res.json(listing);
  });

  // POST Create Inquiry (Linked to a Listing)
  app.post('/api/inquiries', (req, res) => {
    const { listingId, name, phone, email, preferredMoveInDate, message } = req.body;

    if (!listingId || !name || !phone) {
      res.status(400).json({ error: 'listingId, name, and phone are required fields' });
      return;
    }

    // Validate listing exists
    const listing = db.listings.find(l => l.id === listingId);
    if (!listing) {
      res.status(404).json({ error: 'Listing not found to form inquiry link' });
      return;
    }

    const newInquiry: Inquiry = {
      id: `inq-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      listingId,
      name,
      phone,
      email: email || '',
      preferredMoveInDate: preferredMoveInDate || new Date().toISOString().split('T')[0],
      message: message || '',
      createdAt: new Date().toISOString()
    };

    db.inquiries.unshift(newInquiry);
    saveDatabase();

    res.status(201).json({
      success: true,
      message: 'Inquiry registered successfully',
      data: newInquiry
    });
  });

  // POST Create Rental Application (Linked to a Listing)
  app.post('/api/applications', (req, res) => {
    const {
      listingId,
      name,
      phone,
      email,
      occupation,
      incomeRange,
      householdSize,
      preferredMoveInDate,
      notes,
      documentName,
      documentSize
    } = req.body;

    if (!listingId || !name || !phone || !incomeRange || !householdSize) {
      res.status(400).json({ error: 'listingId, name, phone, incomeRange, and householdSize are required fields' });
      return;
    }

    // Validate listing exists
    const listing = db.listings.find(l => l.id === listingId);
    if (!listing) {
      res.status(404).json({ error: 'Listing not found to link rental application' });
      return;
    }

    const newApplication: Application = {
      id: `app-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      listingId,
      name,
      phone,
      email: email || '',
      occupation: occupation || 'Unspecified',
      incomeRange,
      householdSize: parseInt(householdSize, 10) || 1,
      preferredMoveInDate: preferredMoveInDate || new Date().toISOString().split('T')[0],
      notes: notes || '',
      documentUrl: documentName ? `/uploads/mock_${documentName}` : undefined,
      createdAt: new Date().toISOString()
    };

    db.applications.unshift(newApplication);
    saveDatabase();

    res.status(201).json({
      success: true,
      message: 'Rental application successfully registered',
      data: newApplication
    });
  });

  // GET All Inquiries (with optional listing summary join)
  app.get('/api/inquiries', (req, res) => {
    const listSummaries = db.listings.reduce((acc, current) => {
      acc[current.id] = {
        title_en: current.title_en,
        title_so: current.title_so,
        price: current.pricePerMonth,
        city: seedCities.find(c => c.id === current.cityId)?.name_en || 'Unknown'
      };
      return acc;
    }, {} as Record<string, any>);

    const joined = db.inquiries.map(inq => ({
      ...inq,
      listingSummary: listSummaries[inq.listingId] || { title_en: 'Removed Property', title_so: 'Guri la tirtiray', price: 0 }
    }));

    res.json(joined);
  });

  // GET All Applications (with optional listing summary join)
  app.get('/api/applications', (req, res) => {
    const listSummaries = db.listings.reduce((acc, current) => {
      acc[current.id] = {
        title_en: current.title_en,
        title_so: current.title_so,
        price: current.pricePerMonth,
        city: seedCities.find(c => c.id === current.cityId)?.name_en || 'Unknown'
      };
      return acc;
    }, {} as Record<string, any>);

    const joined = db.applications.map(appl => ({
      ...appl,
      listingSummary: listSummaries[appl.listingId] || { title_en: 'Removed Property', title_so: 'Guri la tirtiray', price: 0 }
    }));

    res.json(joined);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
    console.log('Integrated Vite HMR middleware for Hot Development Mode.');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('Serving production bundles static assets from /dist.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SomRent List server booting on port ${PORT}`);
  });
}

startServer();
