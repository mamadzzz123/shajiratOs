import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import shajratLogo from '@/assets/shajrat-logo.png';

interface StartMenuProps {
  onClose: () => void;
  onOpenApp: (component: string, title: string) => void;
}

export const StartMenu = ({ onClose, onOpenApp }: StartMenuProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  const apps = [
    { id: 'fileexplorer', name: 'File Explorer', icon: '📁', description: 'Browse files and folders' },
    { id: 'notepad', name: 'Notepad', icon: '📝', description: 'Text editor for quick notes' },
    { id: 'terminal', name: 'Terminal', icon: '⚡', description: 'Command line interface' },
    { id: 'settings', name: 'Settings', icon: '⚙️', description: 'System preferences' },
    { id: 'calculator', name: 'Calculator', icon: '🧮', description: 'Perform calculations' },
    { id: 'browser', name: 'Web Browser', icon: '🌐', description: 'Browse the internet' },
    { id: 'mediaplayer', name: 'Media Player', icon: '🎵', description: 'Play audio and video files' },
    { id: 'photos', name: 'Photos', icon: '🖼️', description: 'View and organize images' },
  ];

  const filteredApps = apps.filter(app =>
    app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAppClick = (app: typeof apps[0]) => {
    onOpenApp(app.id, app.name);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-40" onClick={onClose}>
      <div 
        className="absolute bottom-16 left-4 w-96 h-[600px] glass-effect rounded-lg p-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <img src={shajratLogo} alt="ShajratOS" className="w-10 h-10" />
          <div>
            <h2 className="text-lg font-bold text-foreground">ShajratOS</h2>
            <p className="text-sm text-muted-foreground">Professional Edition</p>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6">
          <Input
            placeholder="Search for apps, files, and settings..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-secondary/50 border-accent/30 focus:border-primary"
          />
        </div>

        {/* Apps Grid */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-2 gap-2">
            {filteredApps.map(app => (
              <Button
                key={app.id}
                variant="ghost"
                onClick={() => handleAppClick(app)}
                className="h-auto p-3 flex flex-col items-start hover:bg-accent/20 transition-all duration-200"
              >
                <div className="flex items-center gap-2 w-full mb-1">
                  <span className="text-lg">{app.icon}</span>
                  <span className="font-medium text-sm text-foreground">{app.name}</span>
                </div>
                <p className="text-xs text-muted-foreground text-left">{app.description}</p>
              </Button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-border/30 flex justify-between">
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            👤 User Profile
          </Button>
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            🔋 Power
          </Button>
        </div>
      </div>
    </div>
  );
};