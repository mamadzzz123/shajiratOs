import { useState } from 'react';
import { Taskbar } from './Taskbar';
import { StartMenu } from './StartMenu';
import { FileExplorer } from './FileExplorer';
import { Notepad } from './Notepad';
import { Terminal } from './Terminal';
import { Settings } from './Settings';
import { WindowManager } from './WindowManager';

export interface AppWindow {
  id: string;
  title: string;
  component: string;
  isMinimized: boolean;
  isMaximized: boolean;
  position: { x: number; y: number };
  size: { width: number; height: number };
  zIndex: number;
}

const Desktop = () => {
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);
  const [windows, setWindows] = useState<AppWindow[]>([]);
  const [nextZIndex, setNextZIndex] = useState(100);

  const openApp = (component: string, title: string) => {
    const existingWindow = windows.find(w => w.component === component);
    if (existingWindow) {
      focusWindow(existingWindow.id);
      return;
    }

    const newWindow: AppWindow = {
      id: `${component}-${Date.now()}`,
      title,
      component,
      isMinimized: false,
      isMaximized: false,
      position: { x: 100 + windows.length * 30, y: 100 + windows.length * 30 },
      size: { width: 800, height: 600 },
      zIndex: nextZIndex,
    };

    setWindows([...windows, newWindow]);
    setNextZIndex(nextZIndex + 1);
    setIsStartMenuOpen(false);
  };

  const closeWindow = (id: string) => {
    setWindows(windows.filter(w => w.id !== id));
  };

  const minimizeWindow = (id: string) => {
    setWindows(windows.map(w => 
      w.id === id ? { ...w, isMinimized: true } : w
    ));
  };

  const maximizeWindow = (id: string) => {
    setWindows(windows.map(w => 
      w.id === id ? { 
        ...w, 
        isMaximized: !w.isMaximized,
        position: w.isMaximized ? w.position : { x: 0, y: 0 },
        size: w.isMaximized ? w.size : { width: window.innerWidth, height: window.innerHeight - 64 }
      } : w
    ));
  };

  const focusWindow = (id: string) => {
    setWindows(windows.map(w => 
      w.id === id ? { ...w, isMinimized: false, zIndex: nextZIndex } : w
    ));
    setNextZIndex(nextZIndex + 1);
  };

  const updateWindowPosition = (id: string, position: { x: number; y: number }) => {
    setWindows(windows.map(w => 
      w.id === id ? { ...w, position } : w
    ));
  };

  const updateWindowSize = (id: string, size: { width: number; height: number }) => {
    setWindows(windows.map(w => 
      w.id === id ? { ...w, size } : w
    ));
  };

  const renderWindowContent = (component: string) => {
    switch (component) {
      case 'fileexplorer':
        return <FileExplorer />;
      case 'notepad':
        return <Notepad />;
      case 'terminal':
        return <Terminal />;
      case 'settings':
        return <Settings />;
      default:
        return <div className="p-4">App content goes here</div>;
    }
  };

  return (
    <div className="h-screen w-screen bg-desktop-bg relative overflow-hidden">
      {/* Desktop Background */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-desktop-bg via-background to-secondary/20"
        style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, hsl(var(--primary)) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, hsl(var(--accent)) 0%, transparent 50%)`
        }}
      />

      {/* Desktop Icons */}
      <div className="absolute top-4 left-4 flex flex-col gap-4">
        <div 
          className="flex flex-col items-center cursor-pointer group"
          onClick={() => openApp('fileexplorer', 'File Explorer')}
        >
          <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center group-hover:bg-accent transition-colors">
            📁
          </div>
          <span className="text-xs text-foreground mt-1">File Explorer</span>
        </div>
      </div>

      {/* Windows */}
      {windows.map(window => (
        <WindowManager
          key={window.id}
          window={window}
          onClose={() => closeWindow(window.id)}
          onMinimize={() => minimizeWindow(window.id)}
          onMaximize={() => maximizeWindow(window.id)}
          onFocus={() => focusWindow(window.id)}
          onUpdatePosition={(pos) => updateWindowPosition(window.id, pos)}
          onUpdateSize={(size) => updateWindowSize(window.id, size)}
        >
          {renderWindowContent(window.component)}
        </WindowManager>
      ))}

      {/* Start Menu */}
      {isStartMenuOpen && (
        <StartMenu
          onClose={() => setIsStartMenuOpen(false)}
          onOpenApp={openApp}
        />
      )}

      {/* Taskbar */}
      <Taskbar
        windows={windows}
        onToggleStartMenu={() => setIsStartMenuOpen(!isStartMenuOpen)}
        onWindowClick={focusWindow}
        onOpenApp={openApp}
      />
    </div>
  );
};

export default Desktop;