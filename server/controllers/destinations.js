import { pool } from "../config/database.js";

const getDestinations = async (req, res) => {
  try {
    const results = await pool.query('SELECT * FROM destinations ORDER BY id ASC');
    res.json(results.rows);
  } catch (error) {
    console.error('Error fetching destinations:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getDestination = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const results = await pool.query('SELECT * FROM destinations WHERE id = $1', [id]);
    if (results.rows.length === 0) {
      return res.status(404).json({ error: 'Destination not found' });
    }
    res.json(results.rows[0]);
  } catch (error) {
    console.error('Error fetching destination:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const createDestination = async (req, res) => {
  try {
    const { name, description, location } = req.body;
    const results = await pool.query('INSERT INTO destinations (name, description, location) VALUES ($1, $2, $3) RETURNING *', [name, description, location]);
    res.status(201).json(results.rows[0]);
  } catch (error) {
    console.error('Error creating destination:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const updateDestination = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, description, location } = req.body;
    const results = await pool.query('UPDATE destinations SET name = $1, description = $2, location = $3 WHERE id = $4 RETURNING *', [name, description, location, id]);
    if (results.rows.length === 0) {
      return res.status(404).json({ error: 'Destination not found' });
    }
    res.json(results.rows[0]);
  } catch (error) {
    console.error('Error updating destination:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const deleteDestination = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const results = await pool.query('DELETE FROM destinations WHERE id = $1 RETURNING *', [id]);
    if (results.rows.length === 0) {
      return res.status(404).json({ error: 'Destination not found' });
    }
    res.json({ message: 'Destination deleted' });
  } catch (error) {
    console.error('Error deleting destination:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};


export default {
  getDestinations,
  getDestination,   
  createDestination,
  updateDestination,
  deleteDestination
}

