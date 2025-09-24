import React from 'react';
import Card from './ui/Card';
import Button from './ui/Button';
import { ArrowLeft, ExternalLink, Mail, MessageSquare, BarChart3, Users } from 'lucide-react';

const FeedbackGuide = ({ onNavigateToBreakdown }) => {
  const feedbackTools = [
    {
      name: 'Tally',
      type: 'Survey Forms',
      description: 'Create beautiful forms for user surveys and feedback collection',
      url: 'https://tally.so',
      icon: MessageSquare,
      features: ['Free plan available', 'No coding required', 'Great analytics']
    },
    {
      name: 'Typeform',
      type: 'Interactive Surveys',
      description: 'Engaging, conversational forms that users love to fill out',
      url: 'https://typeform.com',
      icon: BarChart3,
      features: ['Beautiful design', 'Logic jumps', 'Integration ready']
    },
    {
      name: 'Mailchimp',
      type: 'Email Marketing',
      description: 'Build email lists and send newsletters to gather ongoing feedback',
      url: 'https://mailchimp.com',
      icon: Mail,
      features: ['Email automation', 'Audience segmentation', 'A/B testing']
    }
  ];

  const feedbackSteps = [
    {
      step: 1,
      title: 'Define Your Questions',
      description: 'Start with 3-5 specific questions about your product or service',
      example: 'What feature would make this most valuable to you?'
    },
    {
      step: 2,
      title: 'Choose Your Tool',
      description: 'Select a tool that matches your audience and goals',
      example: 'Use Tally for quick surveys, Mailchimp for ongoing communication'
    },
    {
      step: 3,
      title: 'Create Your Form',
      description: 'Keep it short, clear, and focused on actionable insights',
      example: 'Ask for rating + one open-ended follow-up question'
    },
    {
      step: 4,
      title: 'Distribute Strategically',
      description: 'Share with your target audience through multiple channels',
      example: 'Social media, email signature, website popup, direct outreach'
    },
    {
      step: 5,
      title: 'Analyze & Act',
      description: 'Look for patterns and implement changes based on feedback',
      example: 'If 80% want feature X, prioritize it in your roadmap'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-lg animate-fade-in">
      {/* Header */}
      <div className="space-y-md">
        <Button 
          variant="outline" 
          onClick={onNavigateToBreakdown}
          className="group"
        >
          <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform duration-200" />
          Back to Action Plan
        </Button>
        
        <div className="text-center space-y-md">
          <h1 className="text-display text-text-primary">User Feedback Setup Guide</h1>
          <p className="text-body text-text-secondary max-w-2xl mx-auto">
            Build a simple, effective feedback loop to validate your ideas and guide your next steps
          </p>
        </div>
      </div>

      {/* Quick Start Steps */}
      <Card>
        <h2 className="text-heading text-text-primary mb-lg">5-Step Feedback Setup</h2>
        <div className="space-y-lg">
          {feedbackSteps.map((step) => (
            <div key={step.step} className="flex space-x-md">
              <div className="flex-shrink-0 w-8 h-8 bg-accent text-bg rounded-full flex items-center justify-center font-bold text-sm">
                {step.step}
              </div>
              <div className="space-y-sm">
                <h3 className="text-lg font-semibold text-text-primary">{step.title}</h3>
                <p className="text-body text-text-secondary">{step.description}</p>
                <div className="text-sm text-accent bg-accent/10 px-sm py-xs rounded-md inline-block">
                  Example: {step.example}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Recommended Tools */}
      <div className="space-y-md">
        <h2 className="text-heading text-text-primary">Recommended Tools</h2>
        <div className="grid md:grid-cols-3 gap-md">
          {feedbackTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Card key={tool.name} className="group hover:scale-105 transition-transform duration-200">
                <div className="space-y-md">
                  <div className="flex items-center space-x-sm">
                    <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                      <Icon size={20} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-text-primary">{tool.name}</h3>
                      <p className="text-sm text-text-secondary">{tool.type}</p>
                    </div>
                  </div>
                  
                  <p className="text-body text-text-secondary">{tool.description}</p>
                  
                  <div className="space-y-xs">
                    {tool.features.map((feature) => (
                      <div key={feature} className="flex items-center space-x-xs">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        <span className="text-sm text-text-secondary">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full group"
                    onClick={() => window.open(tool.url, '_blank')}
                  >
                    Visit {tool.name}
                    <ExternalLink size={14} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Best Practices */}
      <Card className="bg-surface/50">
        <h2 className="text-heading text-text-primary mb-md">Best Practices</h2>
        <div className="grid sm:grid-cols-2 gap-md">
          <div className="space-y-sm">
            <h3 className="font-semibold text-text-primary flex items-center">
              <Users size={16} className="mr-2 text-accent" />
              Do's
            </h3>
            <ul className="space-y-xs text-text-secondary">
              <li>• Keep surveys under 5 minutes</li>
              <li>• Ask specific, actionable questions</li>
              <li>• Follow up with respondents</li>
              <li>• Test your forms before sharing</li>
              <li>• Set clear expectations</li>
            </ul>
          </div>
          <div className="space-y-sm">
            <h3 className="font-semibold text-text-primary flex items-center">
              <MessageSquare size={16} className="mr-2 text-primary" />
              Don'ts
            </h3>
            <ul className="space-y-xs text-text-secondary">
              <li>• Ask leading questions</li>
              <li>• Make surveys too long</li>
              <li>• Ignore negative feedback</li>
              <li>• Survey without purpose</li>
              <li>• Forget to thank participants</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default FeedbackGuide;