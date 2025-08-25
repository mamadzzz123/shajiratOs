import { useState, useRef, useEffect } from 'react';

interface CommandHistory {
  command: string;
  output: string[];
  timestamp: Date;
}

export const Terminal = () => {
  const [currentPath] = useState('C:\\Users\\User');
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandHistory[]>([
    {
      command: 'welcome',
      output: [
        'Welcome to ShajratOS Terminal v1.0',
        'Type "help" for available commands.',
        ''
      ],
      timestamp: new Date()
    }
  ]);
  const [commandIndex, setCommandIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  const commands: Record<string, () => string[]> = {
    help: () => [
      'Available commands:',
      '  help     - Show this help message',
      '  dir      - List directory contents',
      '  cls      - Clear the terminal screen',
      '  date     - Show current date and time',
      '  ver      - Show ShajratOS version',
      '  echo     - Echo text to output',
      '  systeminfo - Display system information',
      ''
    ],
    dir: () => [
      'Directory of C:\\Users\\User',
      '',
      '12/20/2024  10:30 AM    <DIR>          Documents',
      '12/19/2024  02:15 PM    <DIR>          Downloads',
      '12/18/2024  09:45 AM    <DIR>          Pictures',
      '12/17/2024  04:20 PM    <DIR>          Music',
      '12/16/2024  11:55 AM    <DIR>          Videos',
      '12/20/2024  03:10 PM         2,456,789 Report.pdf',
      '12/19/2024  01:30 PM        16,777,216 Project.zip',
      '12/18/2024  08:15 AM             1,234 Notes.txt',
      '               6 File(s)     19,235,239 bytes',
      '               5 Dir(s)   42,949,672,960 bytes free',
      ''
    ],
    cls: () => {
      setHistory([]);
      return [];
    },
    date: () => [new Date().toLocaleString(), ''],
    ver: () => [
      'ShajratOS Professional Edition [Version 1.0.2024]',
      '(c) 2024 ShajratOS Corporation. All rights reserved.',
      ''
    ],
    systeminfo: () => [
      'Host Name:                 SHAJRATOS-PC',
      'OS Name:                   ShajratOS Professional',
      'OS Version:                1.0.2024 Build 2024',
      'System Manufacturer:       ShajratOS Corporation',
      'System Model:              Virtual Desktop',
      'Processor:                 Intel64 Family Virtual Processor',
      'Total Physical Memory:     8,192 MB',
      'Available Physical Memory: 4,096 MB',
      ''
    ]
  };

  const executeCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    const parts = trimmedCmd.split(' ');
    const command = parts[0];
    const args = parts.slice(1);

    let output: string[] = [];

    if (command === '') {
      output = [''];
    } else if (command === 'echo') {
      output = [args.join(' '), ''];
    } else if (commands[command]) {
      output = commands[command]();
    } else {
      output = [`'${command}' is not recognized as an internal or external command,`, 'operable program or batch file.', ''];
    }

    const newEntry: CommandHistory = {
      command: cmd,
      output,
      timestamp: new Date()
    };

    if (command !== 'cls') {
      setHistory(prev => [...prev, newEntry]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      executeCommand(input);
      setInput('');
      setCommandIndex(-1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const commands = history.map(h => h.command).filter(c => c.trim() !== '');
      if (commands.length > 0) {
        const newIndex = commandIndex === -1 ? commands.length - 1 : Math.max(0, commandIndex - 1);
        setCommandIndex(newIndex);
        setInput(commands[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const commands = history.map(h => h.command).filter(c => c.trim() !== '');
      if (commandIndex >= 0) {
        const newIndex = commandIndex + 1;
        if (newIndex >= commands.length) {
          setCommandIndex(-1);
          setInput('');
        } else {
          setCommandIndex(newIndex);
          setInput(commands[newIndex]);
        }
      }
    }
  };

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div 
      className="h-full bg-black text-green-400 font-mono text-sm p-4 overflow-hidden flex flex-col cursor-text"
      onClick={() => inputRef.current?.focus()}
    >
      <div ref={terminalRef} className="flex-1 overflow-y-auto mb-2">
        {history.map((entry, index) => (
          <div key={index} className="mb-2">
            {entry.command.trim() !== '' && (
              <div className="flex">
                <span className="text-yellow-400">{currentPath}&gt;</span>
                <span className="ml-1">{entry.command}</span>
              </div>
            )}
            {entry.output.map((line, lineIndex) => (
              <div key={lineIndex} className="whitespace-pre">
                {line}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="flex items-center">
        <span className="text-yellow-400">{currentPath}&gt;</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="ml-1 bg-transparent border-none outline-none text-green-400 flex-1"
          autoFocus
        />
        <span className="animate-pulse">█</span>
      </div>
    </div>
  );
};