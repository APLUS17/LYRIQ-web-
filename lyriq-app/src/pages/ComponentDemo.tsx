import { useState } from 'react';
import { Music, Play, Settings, Heart } from 'lucide-react';
import { Button, Input, Card } from '../components/ui';
import { TYPOGRAPHY } from '../styles/tokens';

export const ComponentDemo = () => {
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleButtonClick = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (error) setError('');
  };

  const validateInput = () => {
    if (inputValue.length < 3) {
      setError('Song title must be at least 3 characters');
    } else {
      setError('');
    }
  };

  return (
    <div className="min-h-screen bg-bgLight">
      <div className="mobile-container space-y-8">
        
        {/* Header */}
        <header className="text-center py-6">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-accentBlue rounded-2xl p-4 shadow-lg">
              <Music className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className={`${TYPOGRAPHY.display} text-primaryDark mb-2`}>
            LYRIQ Design System
          </h1>
          <p className={`${TYPOGRAPHY.caption} text-secondary`}>
            Mobile-first UI components showcase
          </p>
        </header>

        {/* Button Variants */}
        <Card>
          <h2 className={`${TYPOGRAPHY.heading} text-primaryDark mb-4`}>
            Button Components
          </h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <p className={`${TYPOGRAPHY.caption} text-secondary`}>Primary Buttons</p>
              <div className="flex flex-wrap gap-2">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
              </div>
            </div>
            
            <div className="space-y-2">
              <p className={`${TYPOGRAPHY.caption} text-secondary`}>Button Variants</p>
              <div className="space-y-2">
                <Button variant="primary" fullWidth>
                  <Play className="w-4 h-4 mr-2" />
                  Primary Action
                </Button>
                <Button variant="secondary" fullWidth>
                  <Settings className="w-4 h-4 mr-2" />
                  Secondary Action
                </Button>
                <Button variant="outline" fullWidth>
                  <Heart className="w-4 h-4 mr-2" />
                  Outline Button
                </Button>
                <Button variant="ghost" fullWidth>
                  Ghost Button
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <p className={`${TYPOGRAPHY.caption} text-secondary`}>Interactive States</p>
              <div className="space-y-2">
                <Button 
                  variant="primary" 
                  fullWidth 
                  loading={loading}
                  onClick={handleButtonClick}
                >
                  {loading ? 'Creating Song...' : 'Test Loading State'}
                </Button>
                <Button variant="secondary" fullWidth disabled>
                  Disabled Button
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Input Components */}
        <Card>
          <h2 className={`${TYPOGRAPHY.heading} text-primaryDark mb-4`}>
            Input Components
          </h2>
          <div className="space-y-4">
            <Input
              label="Song Title"
              placeholder="Enter your song title..."
              value={inputValue}
              onChange={handleInputChange}
              onBlur={validateInput}
              error={error}
              helperText="Give your song a memorable name"
              fullWidth
            />
            
            <Input
              label="Artist Name"
              placeholder="Your artist name"
              defaultValue="LYRIQ User"
              fullWidth
            />
            
            <Input
              type="email"
              label="Email"
              placeholder="artist@example.com"
              helperText="For collaboration invites"
              fullWidth
            />
            
            <Input
              type="password"
              label="Password"
              placeholder="Enter password"
              fullWidth
            />
          </div>
        </Card>

        {/* Card Variants */}
        <Card>
          <h2 className={`${TYPOGRAPHY.heading} text-primaryDark mb-4`}>
            Card Components
          </h2>
          <div className="space-y-4">
            <Card variant="default" padding="sm">
              <p className={`${TYPOGRAPHY.body} text-primaryDark`}>
                Default card with small padding
              </p>
            </Card>
            
            <Card variant="elevated" hoverable>
              <div className="flex items-center">
                <Music className="w-5 h-5 text-accentBlue mr-3" />
                <div>
                  <h3 className={`${TYPOGRAPHY.heading} text-primaryDark`}>
                    Hoverable Card
                  </h3>
                  <p className={`${TYPOGRAPHY.caption} text-secondary`}>
                    Hover to see elevation effect
                  </p>
                </div>
              </div>
            </Card>
            
            <Card variant="outlined" padding="lg">
              <h3 className={`${TYPOGRAPHY.heading} text-primaryDark mb-2`}>
                Outlined Card
              </h3>
              <p className={`${TYPOGRAPHY.body} text-secondary`}>
                Large padding with outlined border style
              </p>
            </Card>
          </div>
        </Card>

        {/* Touch Target Demo */}
        <Card>
          <h2 className={`${TYPOGRAPHY.heading} text-primaryDark mb-4`}>
            Touch Targets (44px minimum)
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <Button size="sm" fullWidth>Small (44px)</Button>
            <Button size="md" fullWidth>Medium (44px)</Button>
            <Button size="lg" fullWidth>Large (48px)</Button>
            <Button variant="outline" size="lg" fullWidth>Comfortable</Button>
          </div>
          <p className={`${TYPOGRAPHY.caption} text-secondary mt-3`}>
            All buttons meet WCAG AAA touch target standards
          </p>
        </Card>

        {/* Mobile Responsive Demo */}
        <Card>
          <h2 className={`${TYPOGRAPHY.heading} text-primaryDark mb-4`}>
            Mobile-First Design
          </h2>
          <div className="space-y-3">
            <p className={`${TYPOGRAPHY.body} text-secondary`}>
              This demo is optimized for mobile devices with:
            </p>
            <ul className="space-y-2 text-sm text-secondary ml-4">
              <li>• 44px minimum touch targets</li>
              <li>• 16px screen padding</li>
              <li>• Smooth animations under 300ms</li>
              <li>• High contrast colors (WCAG AA)</li>
              <li>• Large, readable text</li>
            </ul>
          </div>
        </Card>

        {/* Footer */}
        <div className="text-center py-6">
          <p className={`${TYPOGRAPHY.small} text-secondary`}>
            🎵 LYRIQ Design System • Mobile-First • Touch-Optimized
          </p>
        </div>
      </div>
    </div>
  );
};