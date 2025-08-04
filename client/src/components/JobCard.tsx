import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, DollarSign } from "lucide-react";
import { Link } from "react-router-dom";

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary?: string;
  description: string;
  postedAt: string;
  tags?: string[];
}

interface JobCardProps {
  job: Job;
}

const JobCard = ({ job }: JobCardProps) => {
  return (
    <Card className="p-6 hover:shadow-hover transition-all duration-300 animate-fade-in bg-gradient-card border border-border/50">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-foreground mb-2">{job.title}</h3>
          <p className="text-lg text-primary font-medium mb-3">{job.company}</p>
        </div>
        <div className="text-right">
          <Badge variant="secondary" className="mb-2">
            {job.type}
          </Badge>
        </div>
      </div>

      <div className="flex items-center gap-4 mb-4 text-muted-foreground">
        <div className="flex items-center gap-1">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">{job.location}</span>
        </div>
        {job.salary && (
          <div className="flex items-center gap-1">
            <DollarSign className="w-4 h-4" />
            <span className="text-sm">{job.salary}</span>
          </div>
        )}
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          <span className="text-sm">{job.postedAt}</span>
        </div>
      </div>

      <p className="text-muted-foreground mb-4 line-clamp-3">
        {job.description}
      </p>

      {job.tags && (
        <div className="flex flex-wrap gap-2 mb-4">
          {job.tags.map((tag, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      )}

      <div className="flex justify-between items-center">
        <Link to={`/jobs/${job.id}`}>
          <Button variant="outline" size="sm">
            View Details
          </Button>
        </Link>
        <Button variant="primary" size="sm">
          Apply Now
        </Button>
      </div>
    </Card>
  );
};

export default JobCard;