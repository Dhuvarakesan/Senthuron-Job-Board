import express from 'express';
import { createJob, getJobById, getJobs } from '../controllers/jobController';

const router = express.Router();

// Define routes
router.get('/jobs', getJobs);
router.get('/jobs/:id', getJobById);
router.post('/job', createJob);

export default router;
