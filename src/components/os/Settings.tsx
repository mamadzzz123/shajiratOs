import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export const Settings = () => {
  const [activeSection, setActiveSection] = useState('system');
  const [brightness, setBrightness] = useState([75]);
  const [volume, setVolume] = useState([50]);
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  const sections = [
    { id: 'system', name: 'System', icon: '⚙️' },
    { id: 'display', name: 'Display', icon: '🖥️' },
    { id: 'sound', name: 'Sound', icon: '🔊' },
    { id: 'network', name: 'Network', icon: '🌐' },
    { id: 'privacy', name: 'Privacy', icon: '🔒' },
    { id: 'updates', name: 'Updates', icon: '⬇️' },
    { id: 'about', name: 'About', icon: 'ℹ️' },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'system':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>System Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Notifications</p>
                    <p className="text-sm text-muted-foreground">Show system notifications</p>
                  </div>
                  <Switch checked={notifications} onCheckedChange={setNotifications} />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Dark Mode</p>
                    <p className="text-sm text-muted-foreground">Use dark theme</p>
                  </div>
                  <Switch checked={darkMode} onCheckedChange={setDarkMode} />
                </div>

                <div className="space-y-2">
                  <p className="font-medium">Default Browser</p>
                  <Select defaultValue="shajrat-browser">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="shajrat-browser">ShajratOS Browser</SelectItem>
                      <SelectItem value="chrome">Google Chrome</SelectItem>
                      <SelectItem value="firefox">Mozilla Firefox</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'display':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Display Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <p className="font-medium">Brightness</p>
                  <Slider
                    value={brightness}
                    onValueChange={setBrightness}
                    max={100}
                    step={1}
                    className="w-full"
                  />
                  <p className="text-sm text-muted-foreground">{brightness[0]}%</p>
                </div>

                <div className="space-y-2">
                  <p className="font-medium">Resolution</p>
                  <Select defaultValue="1920x1080">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1920x1080">1920 x 1080 (Full HD)</SelectItem>
                      <SelectItem value="2560x1440">2560 x 1440 (2K)</SelectItem>
                      <SelectItem value="3840x2160">3840 x 2160 (4K)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <p className="font-medium">Scaling</p>
                  <Select defaultValue="100">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="100">100% (Recommended)</SelectItem>
                      <SelectItem value="125">125%</SelectItem>
                      <SelectItem value="150">150%</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'sound':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Sound Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <p className="font-medium">Master Volume</p>
                  <Slider
                    value={volume}
                    onValueChange={setVolume}
                    max={100}
                    step={1}
                    className="w-full"
                  />
                  <p className="text-sm text-muted-foreground">{volume[0]}%</p>
                </div>

                <div className="space-y-2">
                  <p className="font-medium">Output Device</p>
                  <Select defaultValue="speakers">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="speakers">Speakers (Built-in)</SelectItem>
                      <SelectItem value="headphones">Headphones</SelectItem>
                      <SelectItem value="bluetooth">Bluetooth Audio</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'about':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>About ShajratOS</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center space-y-4">
                  <div className="text-6xl">🌳</div>
                  <div>
                    <h3 className="text-2xl font-bold">ShajratOS</h3>
                    <p className="text-muted-foreground">Professional Edition</p>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm">
                  <p><strong>Version:</strong> 1.0.2024</p>
                  <p><strong>Build:</strong> 20241220.1</p>
                  <p><strong>Architecture:</strong> x64</p>
                  <p><strong>System Type:</strong> 64-bit operating system</p>
                </div>

                <div className="pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    © 2024 ShajratOS Corporation. All rights reserved.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground">Select a category to view settings</p>
            </CardContent>
          </Card>
        );
    }
  };

  return (
    <div className="h-full flex bg-window-bg">
      {/* Sidebar */}
      <div className="w-64 border-r border-border/30 bg-secondary/30 p-4">
        <h2 className="text-lg font-semibold mb-4">Settings</h2>
        <nav className="space-y-2">
          {sections.map(section => (
            <Button
              key={section.id}
              variant={activeSection === section.id ? "secondary" : "ghost"}
              className="w-full justify-start hover:bg-accent/20"
              onClick={() => setActiveSection(section.id)}
            >
              <span className="mr-3">{section.icon}</span>
              {section.name}
            </Button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        {renderContent()}
      </div>
    </div>
  );
};