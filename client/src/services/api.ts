const API_BASE_URL = 'http://localhost:6969';

export interface Job {
  id: string;
  _id?: string; // Add _id to match API response
  title: string;
  company: string;
  location: string;
  type: string;
  salary?: string;
  description: string;
  requirements?: string[];
  benefits?: string[];
  postedAt: string;
  tags?: string[];
}

export interface CreateJobData {
  title: string;
  company: string;
  location: string;
  type: string;
  salary?: string;
  description: string;
  requirements?: string[];
  benefits?: string[];
  tags?: string[];
}

class JobsAPI {
  async getAllJobs(): Promise<Job[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/jobs`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching jobs:', error);
      // Return mock data for development
      return []
      // return th;
    }
  }

  async getJobById(id: string): Promise<Job> {
    try {
      const response = await fetch(`${API_BASE_URL}/jobs/${id}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching job:', error);
      // Return mock data for development
      // const jobs = this.getMockJobs();
      // const job = jobs.find(j => j.id === id);
      // if (!job) {
      //   throw new Error('Job not found');
      // }
      // return job;
    }
  }

  async createJob(jobData: CreateJobData): Promise<Job> {
    try {
      const response = await fetch(`${API_BASE_URL}/job`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(jobData),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error creating job:', error);
      throw error;
    }
  }


}

export const jobsAPI = new JobsAPI();