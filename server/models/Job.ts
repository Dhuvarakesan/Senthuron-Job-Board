import mongoose from 'mongoose';

interface Job {
  title: string;
  company: string;
  location: string;
  salary?: string;
  type: string;
  tags?: string[];
  description: string;
  requirements?: string[];
  benefits?: string[];
  postedAt?: Date;
}

const jobSchema = new mongoose.Schema<Job>({
  title: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String, required: true },
  salary: { type: String },
  type: { type: String, required: true },
  tags: [String],
  description: { type: String, required: true },
  requirements: [String],
  benefits: [String],
  postedAt: { type: Date, default: Date.now },
});

const JobModel = mongoose.model<Job>('Job', jobSchema);

export default JobModel;
