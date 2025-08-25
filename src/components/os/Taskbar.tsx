import { Button } from '@/components/ui/button';
import { AppWindow } from './Desktop';
import shajratLogo from '@/assets/shajrat-logo.png';

interface TaskbarProps {
  windows: AppWindow[];
  onToggleStartMenu: () => void;
  onWindowClick: (id: string) => void;
  onOpenApp: (component: string, title: string) => void;
}

export const Taskbar = ({ windows, onToggleStartMenu, onWindowClick, onOpenApp }: TaskbarProps) => {
  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const currentDate = new Date().toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });

  const visibleWindows = windows.filter(w => !w.isMinimized);

  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 os-taskbar flex items-center px-2 z-50">
      {/* Start Button */}
      <Button
        variant="ghost"
        size="lg"
        onClick={onToggleStartMenu}
        className="h-12 px-4 hover:bg-accent/20 transition-all duration-200"
      >
        <img src={shajratLogo} alt="ShajratOS" className="w-8 h-8 mr-2" />
        <span className="font-semibold text-foreground">ShajratOS</span>
      </Button>

      {/* Search Button */}
      <Button
        variant="ghost"
        size="lg"
        className="h-12 px-4 mx-2 hover:bg-accent/20 transition-all duration-200"
      >
        🔍
      </Button>

      {/* Running Applications */}
      <div className="flex-1 flex items-center gap-1 px-2">
        {windows.map(window => (
          <Button
            key={window.id}
            variant={window.isMinimized ? "outline" : "secondary"}
            size="sm"
            onClick={() => onWindowClick(window.id)}
            className={`h-10 px-3 max-w-48 truncate hover:bg-accent/30 transition-all duration-200 ${
              !window.isMinimized ? 'bg-accent/20 border-accent' : ''
            }`}
          >
            {window.title}
          </Button>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="flex items-center gap-1 mr-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onOpenApp('fileexplorer', 'File Explorer')}
          className="h-10 w-10 p-0 hover:bg-accent/20"
        >
          📁
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onOpenApp('terminal', 'Terminal')}
          className="h-10 w-10 p-0 hover:bg-accent/20"
        >
          ⚡
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onOpenApp('settings', 'Settings')}
          className="h-10 w-10 p-0 hover:bg-accent/20"
        >
          ⚙️
        </Button>
      </div>

      {/* System Tray */}
      <div className="flex items-center gap-2 px-3 text-sm">
        <div className="flex flex-col items-end text-xs">
          <span className="text-foreground font-medium">{currentTime}</span>
          <span className="text-muted-foreground">{currentDate}</span>
        </div>
      </div>
    </div>
  );
};