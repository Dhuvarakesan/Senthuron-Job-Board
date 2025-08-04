import Header from "@/components/Header";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { jobsAPI } from "@/services/api";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const ViewJobDetail = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        const jobData = await jobsAPI.getJobById(id);
        setJob(jobData);
      } catch (error) {
        toast({
          title: "Error fetching job details",
          description: "Unable to fetch job details. Please try again later.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchJobDetails();
  }, [id, toast]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!job) {
    return <div>Job not found</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Jobs
        </Link>

        {/* Job Details */}
        <Card className="max-w-4xl mx-auto p-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">{job.title}</h1>
          <p className="text-muted-foreground mb-4">{job.company}</p>
          <p className="text-muted-foreground mb-4">{job.location}</p>
          <p className="text-muted-foreground mb-4">{job.type}</p>
          <p className="text-muted-foreground mb-4">{job.salary}</p>

          <h2 className="text-xl font-bold text-foreground mt-6">Description</h2>
          <p className="text-muted-foreground mb-4">{job.description}</p>

          <h2 className="text-xl font-bold text-foreground mt-6">Requirements</h2>
          <ul className="list-disc pl-6 text-muted-foreground">
            {job.requirements.map((req, index) => (
              <li key={index}>{req}</li>
            ))}
          </ul>

          <h2 className="text-xl font-bold text-foreground mt-6">Benefits</h2>
          <ul className="list-disc pl-6 text-muted-foreground">
            {job.benefits.map((benefit, index) => (
              <li key={index}>{benefit}</li>
            ))}
          </ul>

          <h2 className="text-xl font-bold text-foreground mt-6">Tags</h2>
          <div className="flex flex-wrap gap-2">
            {job.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-muted-foreground text-background rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ViewJobDetail;
