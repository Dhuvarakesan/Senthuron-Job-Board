import Header from '@/components/Header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { fetchJobDetails } from '@/store/actions/jobActions';
import { AppDispatch, RootState } from '@/store/store';
import { ArrowLeft, Building, Clock, DollarSign, MapPin } from 'lucide-react';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';

const JobDetail = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const dispatch: AppDispatch = useDispatch();
  const { job, loading, error } = useSelector((state: RootState) => state.jobs);

  useEffect(() => {
    if (id) {
      dispatch(fetchJobDetails(id));
    } else {
      console.error('Job ID is undefined');
    }
  }, [id, dispatch]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Loading job details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Job Not Found</h1>
            <Link to="/">
              <Button variant="primary">Back to Jobs</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleApply = () => {
    toast({
      title: "Application Submitted!",
      description: `Your application for ${job.title} at ${job.company} has been submitted.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Jobs
        </Link>

        {/* Job Header */}
        <Card className="p-8 mb-8 bg-gradient-card border border-border/50">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-foreground mb-3">{job.title}</h1>
              <div className="flex items-center gap-2 mb-4">
                <Building className="w-5 h-5 text-primary" />
                <span className="text-xl font-medium text-primary">{job.company}</span>
              </div>
              
              <div className="flex flex-wrap gap-4 text-muted-foreground mb-6">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{job.location}</span>
                </div>
                {job.salary && (
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    <span>{job.salary}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>Posted {job.postedAt}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Badge variant="secondary" className="text-sm">{job.type}</Badge>
                {job.tags && job.tags.map((tag, index) => (
                  <Badge key={index} variant="outline" className="text-sm">{tag}</Badge>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Button variant="primary" size="lg" onClick={handleApply} className="min-w-[200px]">
                Apply for this Job
              </Button>
              <Button variant="outline" size="lg">
                Save Job
              </Button>
            </div>
          </div>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">Job Description</h2>
              <div className="prose max-w-none">
                <p className="text-muted-foreground leading-relaxed">{job.description}</p>
              </div>
            </Card>

            {/* Requirements */}
            {job.requirements && job.requirements.length > 0 && (
              <Card className="p-6">
                <h2 className="text-xl font-semibold text-foreground mb-4">Requirements</h2>
                <ul className="space-y-2">
                  {job.requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-muted-foreground">{req}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {/* Benefits */}
            {job.benefits && job.benefits.length > 0 && (
              <Card className="p-6">
                <h2 className="text-xl font-semibold text-foreground mb-4">Benefits</h2>
                <ul className="space-y-2">
                  {job.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-muted-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Apply</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Ready to apply? Click the button below to submit your application.
              </p>
              <Button variant="primary" className="w-full" onClick={handleApply}>
                Apply Now
              </Button>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Share this Job</h3>
              <div className="space-y-2">
                <Button variant="outline" className="w-full text-sm">
                  Copy Link
                </Button>
                <Button variant="outline" className="w-full text-sm">
                  Share via Email
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;