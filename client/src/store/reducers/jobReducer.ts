import { Job } from '@/services/api';
import { createReducer } from '@reduxjs/toolkit';
import { createJob, fetchJobById, fetchJobDetails, fetchJobs } from '../actions/jobActions';

const initialState = {
  jobs: [],
  selectedJob: null,
  job: null as Job | null,
  loading: false,
  error: null,
};

const jobReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(fetchJobs.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(fetchJobs.fulfilled, (state, action) => {
      state.loading = false;
      state.jobs = action.payload;
    })
    .addCase(fetchJobs.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })
    .addCase(fetchJobById.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(fetchJobById.fulfilled, (state, action) => {
      state.loading = false;
      state.selectedJob = action.payload;
    })
    .addCase(fetchJobById.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })
    .addCase(createJob.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(createJob.fulfilled, (state, action) => {
      state.loading = false;
      state.jobs.push(action.payload);
    })
    .addCase(createJob.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })
    .addCase(fetchJobDetails.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(fetchJobDetails.fulfilled, (state, action) => {
      state.loading = false;
      state.job = action.payload;
    })
    .addCase(fetchJobDetails.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
});

export default jobReducer;
