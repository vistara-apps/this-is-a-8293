import React from 'react';
import Button from './ui/Button';
import Card from './ui/Card';
import { ArrowRight, Target, CheckSquare, Users } from 'lucide-react';

const LandingPage = ({ onStartPlanning }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-xl animate-fade-in">
      {/* Hero Section */}
      <div className="text-center space-y-lg">
        <h1 className="text-display text-text-primary">
          Chart your course after 
          <span className="text-accent"> 'what else?'</span>
        </h1>
        <p className="text-body text-text-secondary max-w-2xl mx-auto">
          Transform project uncertainty into structured action. Get a comprehensive MECE breakdown 
          of your next steps, from product development to user feedback loops.
        </p>
        <Button 
          variant="primary" 
          size="lg" 
          onClick={onStartPlanning}
          className="group"
        >
          Start Planning Your Next Step
          <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
        </Button>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-lg">
        <Card className="text-center space-y-md group hover:scale-105 transition-transform duration-200">
          <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mx-auto group-hover:bg-accent/30 transition-colors duration-200">
            <Target className="text-accent" size={24} />
          </div>
          <h3 className="text-heading text-text-primary">MECE Breakdown</h3>
          <p className="text-body text-text-secondary">
            Get structured, mutually exclusive categories covering product, growth, 
            monetization, and validation strategies.
          </p>
        </Card>

        <Card className="text-center space-y-md group hover:scale-105 transition-transform duration-200">
          <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mx-auto group-hover:bg-primary/30 transition-colors duration-200">
            <CheckSquare className="text-primary" size={24} />
          </div>
          <h3 className="text-heading text-text-primary">Actionable Tasks</h3>
          <p className="text-body text-text-secondary">
            Every category breaks down into specific, bite-sized tasks you can 
            complete and check off immediately.
          </p>
        </Card>

        <Card className="text-center space-y-md group hover:scale-105 transition-transform duration-200">
          <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mx-auto group-hover:bg-accent/30 transition-colors duration-200">
            <Users className="text-accent" size={24} />
          </div>
          <h3 className="text-heading text-text-primary">Feedback Setup</h3>
          <p className="text-body text-text-secondary">
            Learn how to establish user feedback loops with recommended tools 
            and simple implementation guides.
          </p>
        </Card>
      </div>

      {/* Benefits Section */}
      <Card className="bg-surface/50">
        <div className="space-y-lg">
          <h2 className="text-heading text-text-primary text-center">
            Stop asking "what else?" and start building
          </h2>
          <div className="grid sm:grid-cols-2 gap-md text-text-secondary">
            <div className="space-y-sm">
              <div className="flex items-start space-x-sm">
                <div className="w-2 h-2 bg-accent rounded-full mt-3 flex-shrink-0" />
                <p className="text-body">Reduce decision paralysis with clear next steps</p>
              </div>
              <div className="flex items-start space-x-sm">
                <div className="w-2 h-2 bg-accent rounded-full mt-3 flex-shrink-0" />
                <p className="text-body">Build momentum with actionable micro-tasks</p>
              </div>
            </div>
            <div className="space-y-sm">
              <div className="flex items-start space-x-sm">
                <div className="w-2 h-2 bg-accent rounded-full mt-3 flex-shrink-0" />
                <p className="text-body">Validate ideas with structured feedback approaches</p>
              </div>
              <div className="flex items-start space-x-sm">
                <div className="w-2 h-2 bg-accent rounded-full mt-3 flex-shrink-0" />
                <p className="text-body">Cover all critical business areas systematically</p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default LandingPage;