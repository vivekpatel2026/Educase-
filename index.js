// index.js
const express = require('express');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// --- API Endpoints ---

/**
 * @api {post} /addSchool Add a new school
 * @description Validates and inserts a new school into the database.
 */
app.post('/addSchool', async (req, res) => {
  try {
    const { name, address, latitude, longitude } = req.body;

    // 1. Validation
    if (!name || !address || latitude === undefined || longitude === undefined) {
      return res.status(400).json({ error: 'All fields (name, address, latitude, longitude) are required.' });
    }
    if (typeof latitude !== 'number' || typeof longitude !== 'number') {
      return res.status(400).json({ error: 'Latitude and longitude must be numbers.' });
    }

    // 2. Database Insertion
    const [result] = await pool.query(
      'INSERT INTO school (name, address, latitude, longitude) VALUES (?, ?, ?, ?)',
      [name, address, latitude, longitude]
    );

    res.status(201).json({
      message: 'School added successfully!',
      schoolId: result.insertId
    });

  } catch (error) {
    console.error('Error adding school:', error);
    res.status(500).json({ error: 'Failed to add school.' });
  }
});


/**
 * @api {get} /listSchools List schools by proximity
 * @description Fetches all schools and sorts them by distance from the user's location.
 */
app.get('/listSchools', async (req, res) => {
  try {
    const { lat, lon } = req.query;

    // 1. Validation
    if (lat === undefined || lon === undefined) {
      return res.status(400).json({ error: 'User latitude (lat) and longitude (lon) are required query parameters.' });
    }
    const userLat = parseFloat(lat);
    const userLon = parseFloat(lon);
    if (isNaN(userLat) || isNaN(userLon)) {
      return res.status(400).json({ error: 'Invalid latitude or longitude format.' });
    }

    // 2. Database Query with Distance Calculation (Haversine Formula)
    // The formula calculates the distance between two points on a sphere.
    // 6371 is the Earth's radius in kilometers.
    const query = `
      SELECT 
        id, name, address, latitude, longitude,
        ( 6371 * acos( 
            cos( radians(?) ) 
            * cos( radians( latitude ) ) 
            * cos( radians( longitude ) - radians(?) ) 
            + sin( radians(?) ) 
            * sin( radians( latitude ) ) 
          ) 
        ) AS distance
      FROM school
      ORDER BY distance ASC;
    `;

    const [schools] = await pool.query(query, [userLat, userLon, userLat]);
    
    res.status(200).json(schools);

  } catch (error) {
    console.error('Error fetching schools:', error);
    res.status(500).json({ error: 'Failed to fetch schools.' });
  }
});


// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});