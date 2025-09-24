import React, { useState } from 'react';
import Button from './ui/Button';
import Card from './ui/Card';
import Input from './ui/Input';
import { ArrowRight } from 'lucide-react';

const ProjectForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    projectName: '',
    projectStage: '',
    currentChallenge: '',
    primaryGoal: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.projectName && formData.projectStage && formData.currentChallenge) {
      onSubmit(formData);
    }
  };

  const isFormValid = formData.projectName && formData.projectStage && formData.currentChallenge;

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <Card>
        <div className="space-y-lg">
          <div className="text-center space-y-md">
            <h1 className="text-display text-text-primary">Tell us about your project</h1>
            <p className="text-body text-text-secondary">
              Help us create a personalized breakdown of your next steps
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-lg">
            <div className="space-y-md">
              <Input
                label="Project Name"
                placeholder="What are you building?"
                value={formData.projectName}
                onChange={(value) => handleInputChange('projectName', value)}
                required
              />

              <div className="space-y-sm">
                <label className="block text-body font-medium text-text-primary">
                  Current Stage
                </label>
                <div className="grid sm:grid-cols-2 gap-sm">
                  {[
                    { value: 'idea', label: 'Just an idea' },
                    { value: 'mvp', label: 'Building MVP' },
                    { value: 'launch', label: 'Ready to launch' },
                    { value: 'growth', label: 'Post-launch growth' }
                  ].map((stage) => (
                    <button
                      key={stage.value}
                      type="button"
                      onClick={() => handleInputChange('projectStage', stage.value)}
                      className={`p-md rounded-md border-2 text-left transition-all duration-200 ${
                        formData.projectStage === stage.value
                          ? 'border-primary bg-primary/10 text-text-primary'
                          : 'border-surface bg-surface text-text-secondary hover:border-primary/50'
                      }`}
                    >
                      <div className="font-medium">{stage.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              <Input
                label="What's your main 'what else?' question?"
                placeholder="e.g., How do I get my first users? What features should I build next?"
                value={formData.currentChallenge}
                onChange={(value) => handleInputChange('currentChallenge', value)}
                multiline
                required
              />

              <Input
                label="Primary Goal (Optional)"
                placeholder="What would success look like in 3 months?"
                value={formData.primaryGoal}
                onChange={(value) => handleInputChange('primaryGoal', value)}
                multiline
              />
            </div>

            <Button 
              type="submit" 
              variant="primary" 
              size="lg" 
              disabled={!isFormValid}
              className="w-full group"
            >
              Generate My Action Plan
              <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
};

export default ProjectForm;