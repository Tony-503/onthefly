// Update the number of likes for a specific activity
export const updateActivityLikes = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { likes } = req.body;
    const results = await pool.query('UPDATE activities SET likes = $1 WHERE id = $2 RETURNING *', [likes, id]);
    if (results.rows.length === 0) {
      return res.status(404).json({ error: 'Activity not found' });
    }
    res.json(results.rows[0]);
  } catch (error) {
    console.error('Error updating activity likes:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
import { pool } from "../config/database.js";



const getActivities = async (req, res) => {
  try {
    const results = await pool.query('SELECT * FROM activities ORDER BY id ASC')
    res.json(results.rows)
  } catch (error) {
    console.error('Error fetching activities:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}



const getTripActivities = async (req, res) => {
    try {
    const tripId = parseInt(req.params.trip_id)
    const results = await pool.query('SELECT * FROM activities WHERE trip_id = $1 ORDER BY id ASC', [tripId])
    res.json(results.rows)    
    }catch (error) {
      console.error('Error fetching trip activities:', error)
      res.status(500).json({ error: 'Internal server error' })
    }
}



const createActivity = async (req, res) => {
    try{
    const { name, description, location, date, time, cost, trip_id } = req.body
    const results = await pool.query('INSERT INTO activities (name, description, location, date, time, cost, trip_id) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *', [name, description, location, date, time, cost, trip_id])
    res.status(201).json(results.rows[0])
    }catch (error) {
      console.error('Error creating activity:', error)
      res.status(500).json({ error: 'Internal server error' })
    }
}


const updateActivity = async (req, res) => {
    try {
      const activityId = parseInt(req.params.id)
      const { name, description, location, date, time, cost } = req.body      
    } catch (error) {
      console.error('Error updating activity:', error)
      res.status(500).json({ error: 'Internal server error' })
    }
}

const deleteActivity = async (req, res) => {
    try {
      const activityId = parseInt(req.params.id)
      await pool.query('DELETE FROM activities WHERE id = $1', [activityId])
      res.status(204).send()
    } catch (error) {
      console.error('Error deleting activity:', error)
      res.status(500).json({ error: 'Internal server error' })
    }
}



export default {
  getActivities,
  getTripActivities,
  createActivity,
  updateActivity,
  deleteActivity
}   
