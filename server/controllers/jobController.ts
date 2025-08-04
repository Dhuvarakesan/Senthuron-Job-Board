import { Request, Response } from 'express';
import JobModel from '../models/Job';

// Retrieve all job listings
export const getJobs = async (req: Request, res: Response) => {
  try {
    const jobs = await JobModel.find();
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving jobs', error });
  }
};

// Retrieve a specific job listing
export const getJobById = async (req: Request, res: Response) => {
  try {
    const job = await JobModel.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.status(200).json(job);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving job', error });
  }
};

// Create a new job entry
export const createJob = async (req: Request, res: Response) => {
  try {
    const newJob = new JobModel(req.body);
    const savedJob = await newJob.save();
    res.status(201).json(savedJob);
  } catch (error) {
    res.status(500).json({ message: 'Error creating job', error });
  }
};
