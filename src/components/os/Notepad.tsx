import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

export const Notepad = () => {
  const [content, setContent] = useState('Welcome to ShajratOS Notepad!\n\nThis is a simple text editor for your notes and documents.\n\nFeatures:\n• Clean, distraction-free writing environment\n• Automatic save functionality\n• Modern dark theme\n• Seamless integration with ShajratOS\n\nStart typing to begin...');
  const [fileName, setFileName] = useState('Untitled.txt');
  const [isModified, setIsModified] = useState(false);

  const handleContentChange = (value: string) => {
    setContent(value);
    setIsModified(true);
  };

  const handleSave = () => {
    // In a real implementation, this would save to the file system
    setIsModified(false);
    console.log('File saved:', fileName);
  };

  const handleNew = () => {
    setContent('');
    setFileName('Untitled.txt');
    setIsModified(false);
  };

  return (
    <div className="h-full flex flex-col bg-window-bg">
      {/* Menu Bar */}
      <div className="p-2 border-b border-border/30 bg-secondary/30">
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" className="text-xs hover:bg-accent/20">
              File
            </Button>
            <Button variant="ghost" size="sm" className="text-xs hover:bg-accent/20">
              Edit
            </Button>
            <Button variant="ghost" size="sm" className="text-xs hover:bg-accent/20">
              View
            </Button>
            <Button variant="ghost" size="sm" className="text-xs hover:bg-accent/20">
              Help
            </Button>
          </div>
          
          <div className="ml-auto flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleNew}
              className="text-xs hover:bg-accent/20"
            >
              New
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSave}
              className="text-xs hover:bg-accent/20"
            >
              Save {isModified && '*'}
            </Button>
          </div>
        </div>
      </div>

      {/* File Info */}
      <div className="px-3 py-1 bg-muted/30 border-b border-border/30 text-xs text-muted-foreground">
        {fileName} {isModified && '(Modified)'} • {content.length} characters
      </div>

      {/* Text Editor */}
      <div className="flex-1 p-3">
        <Textarea
          value={content}
          onChange={(e) => handleContentChange(e.target.value)}
          className="w-full h-full resize-none border-0 bg-transparent text-sm font-mono leading-relaxed focus:ring-0 focus:outline-none"
          placeholder="Start typing..."
          style={{ minHeight: '100%' }}
        />
      </div>

      {/* Status Bar */}
      <div className="p-2 border-t border-border/30 bg-secondary/30 text-xs text-muted-foreground flex justify-between">
        <span>Line: 1, Column: 1</span>
        <span>UTF-8 • Windows (CRLF)</span>
      </div>
    </div>
  );
};