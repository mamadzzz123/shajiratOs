import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface FileItem {
  name: string;
  type: 'folder' | 'file';
  size?: string;
  modified: string;
}

export const FileExplorer = () => {
  const [currentPath, setCurrentPath] = useState('C:\\Users\\User');
  const [searchQuery, setSearchQuery] = useState('');

  const files: FileItem[] = [
    { name: 'Documents', type: 'folder', modified: '12/20/2024' },
    { name: 'Downloads', type: 'folder', modified: '12/19/2024' },
    { name: 'Pictures', type: 'folder', modified: '12/18/2024' },
    { name: 'Music', type: 'folder', modified: '12/17/2024' },
    { name: 'Videos', type: 'folder', modified: '12/16/2024' },
    { name: 'Desktop', type: 'folder', modified: '12/15/2024' },
    { name: 'Report.pdf', type: 'file', size: '2.4 MB', modified: '12/20/2024' },
    { name: 'Project.zip', type: 'file', size: '15.7 MB', modified: '12/19/2024' },
    { name: 'Notes.txt', type: 'file', size: '1.2 KB', modified: '12/18/2024' },
  ];

  const filteredFiles = files.filter(file =>
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getFileIcon = (item: FileItem) => {
    if (item.type === 'folder') return '📁';
    const ext = item.name.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'pdf': return '📄';
      case 'zip': case 'rar': return '📦';
      case 'txt': return '📝';
      case 'jpg': case 'png': case 'gif': return '🖼️';
      case 'mp3': case 'wav': return '🎵';
      case 'mp4': case 'avi': return '🎬';
      default: return '📄';
    }
  };

  return (
    <div className="h-full flex flex-col bg-window-bg">
      {/* Toolbar */}
      <div className="p-3 border-b border-border/30 bg-secondary/30">
        <div className="flex items-center gap-2 mb-2">
          <Button variant="ghost" size="sm" className="hover:bg-accent/20">
            ← Back
          </Button>
          <Button variant="ghost" size="sm" className="hover:bg-accent/20">
            → Forward
          </Button>
          <Button variant="ghost" size="sm" className="hover:bg-accent/20">
            ↑ Up
          </Button>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-secondary rounded-md px-3 py-1 text-sm font-mono">
            {currentPath}
          </div>
          <Input
            placeholder="Search files..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-48 bg-secondary/50 border-accent/30"
          />
        </div>
      </div>

      {/* File List */}
      <div className="flex-1 overflow-auto">
        <div className="p-2">
          {filteredFiles.map((file, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-2 rounded hover:bg-accent/10 cursor-pointer group transition-colors"
            >
              <span className="text-lg">{getFileIcon(file)}</span>
              <div className="flex-1">
                <div className="text-sm font-medium text-foreground">{file.name}</div>
                <div className="text-xs text-muted-foreground">
                  {file.type === 'file' && file.size} • Modified {file.modified}
                </div>
              </div>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                  Open
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Status Bar */}
      <div className="p-2 border-t border-border/30 bg-secondary/30 text-xs text-muted-foreground">
        {filteredFiles.length} items • {filteredFiles.filter(f => f.type === 'folder').length} folders
      </div>
    </div>
  );
};