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
    const tripId = parseInt(req.params.tripId)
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



export default {
  getActivities,
  getTripActivities
}   