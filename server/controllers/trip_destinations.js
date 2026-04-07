import { pool } from "../config/database.js";

const getTripsDestinations = async (req, res) => {
  try {
    const results = await pool.query('SELECT * FROM trip_destinations ORDER BY id ASC');
    res.json(results.rows);
  } catch (error) {
    console.error('Error fetching trip_destinations:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getAllTrips = async (req, res) => {
  try {
    const destinationId = parseInt(req.params.destination_id);
    const results = await pool.query('SELECT * FROM trip_destinations WHERE destination_id = $1', [destinationId]);
    res.json(results.rows);
  } catch (error) {
    console.error('Error fetching trips for destination:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getAllDestinations = async (req, res) => {
  try {
    const tripId = parseInt(req.params.trip_id);
    const results = await pool.query('SELECT * FROM trip_destinations WHERE trip_id = $1', [tripId]);
    res.json(results.rows);
  } catch (error) {
    console.error('Error fetching destinations for trip:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createTripDestination = async (req, res) => {
  try {
    const { trip_id, destination_id } = req.body;
    const results = await pool.query('INSERT INTO trip_destinations (trip_id, destination_id) VALUES ($1, $2) RETURNING *', [trip_id, destination_id]);
    res.status(201).json(results.rows[0]);
  } catch (error) {
    console.error('Error creating trip_destination:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};


export default {
  getTripsDestinations,
  getAllTrips,  
  getAllDestinations,
  createTripDestination
}
