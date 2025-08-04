import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-card border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-card/95">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">  </span>
          </div>
          <span className="text-xl font-bold text-foreground">JobBoard</span>
        </Link>
        
        {/* <nav className="hidden md:flex items-center space-x-6">
          <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">
            Browse Jobs
          </Link>
          <Link to="/post-job" className="text-muted-foreground hover:text-foreground transition-colors">
            Post a Job
          </Link>
        </nav> */}

        <Link to="/post-job">
          <Button variant="primary" size="sm" className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Post Job
          </Button>
        </Link>
      </div>
    </header>
  );
};

export default Header;