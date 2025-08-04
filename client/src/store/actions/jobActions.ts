import { jobsAPI } from '@/services/api';
import { createAction, createAsyncThunk } from '@reduxjs/toolkit';

const API_BASE_URL = 'http://localhost:6969';

export const fetchJobs = createAsyncThunk('jobs/fetch', async (_, { rejectWithValue }) => {
  try {
    const response = await fetch(`${API_BASE_URL}/jobs`);
    if (!response.ok) {
      throw new Error('Failed to fetch jobs');
    }
    return await response.json();
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

export const fetchJobById = createAsyncThunk('jobs/fetchById', async (id, { rejectWithValue }) => {
  try {
    const response = await fetch(`${API_BASE_URL}/jobs/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch job');
    }
    return await response.json();
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

export const createJob = createAsyncThunk('jobs/create', async (jobData, { rejectWithValue }) => {
  try {
    const response = await fetch(`${API_BASE_URL}/jobs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(jobData),
    });
    if (!response.ok) {
      throw new Error('Failed to create job');
    }
    return await response.json();
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

export const fetchJobDetails = createAsyncThunk(
  'job/fetchJobDetails',
  async (id: string, { rejectWithValue }) => {
    try {
      const job = await jobsAPI.getJobById(id);
      return job;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to fetch job details');
    }
  }
);

export const fetchJobsSuccess = createAction('jobs/fetchSuccess');
export const fetchJobsFailure = createAction('jobs/fetchFailure');
