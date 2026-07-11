import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import Editor from '@monaco-editor/react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { templates, defaultHtml } from '@/lib/templates';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  SmartPhone01Icon,
  Tablet01Icon,
  ComputerIcon,
  SmartPhone02Icon,
  Tablet02Icon,
  CopyIcon,
  CodeIcon,
  EyeIcon,
  Download01Icon,
  RefreshIcon,
  Tick02Icon,
  Moon02Icon,
  Sun03Icon,
  LayoutTable01Icon,
} from '@hugeicons/core-free-icons';

interface DeviceSize {
  name: string;
  width: number;
  height: number;
  icon: any;
  description: string;
}

const deviceSizes: DeviceSize[] = [
  { name: 'iPhone SE', width: 375, height: 667, icon: SmartPhone01Icon, description: '375×667' },
  { name: 'iPhone 12', width: 390, height: 844, icon: SmartPhone01Icon, description: '390×844' },
  { name: 'iPhone 14 Pro', width: 393, height: 852, icon: SmartPhone02Icon, description: '393×852' },
  { name: 'Samsung Galaxy', width: 360, height: 640, icon: SmartPhone02Icon, description: '360×640' },
  { name: 'iPad Mini', width: 768, height: 1024, icon: Tablet01Icon, description: '768×1024' },
  { name: 'iPad Pro', width: 1024, height: 1366, icon: Tablet02Icon, description: '1024×1366' },
  { name: 'Desktop', width: 1440, height: 900, icon: ComputerIcon, description: '1440×900' },
  { name: 'MacBook', width: 1280, height: 800, icon: ComputerIcon, description: '1280×800' },
];

const STORAGE_KEY = 'email-preview:html';
const THEME_KEY = 'email-preview:theme';

export function EmailPreview() {
  const [theme, setTheme] = useState<'dark' | 'light'>(
    () => (localStorage.getItem(THEME_KEY) as 'dark' | 'light') || 'dark'
  );

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    document.body.classList.toggle('dark', theme === 'dark');
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const [htmlContent, setHtmlContent] = useState(
    () => localStorage.getItem(STORAGE_KEY) ?? defaultHtml
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, htmlContent);
  }, [htmlContent]);

  const [selectedDevice, setSelectedDevice] = useState<DeviceSize>(deviceSizes[6]); // Default to Desktop
  const [copied, setCopied] = useState(false);

  // Scale the true-resolution device frame down to fit the preview area.
  const stageRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const update = () => {
      const padding = 48;
      const availW = stage.clientWidth - padding;
      const availH = stage.clientHeight - padding;
      const next = Math.min(
        availW / selectedDevice.width,
        availH / selectedDevice.height,
        1
      );
      setScale(next > 0 ? next : 1);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [selectedDevice]);

  const handleDeviceChange = (deviceName: string) => {
    const device = deviceSizes.find((d) => d.name === deviceName);
    if (device) setSelectedDevice(device);
  };

  const applyTemplate = (id: string) => {
    const tpl = templates.find((t) => t.id === id);
    if (tpl) setHtmlContent(tpl.html);
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(htmlContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const downloadHtml = () => {
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'email.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetContent = () => {
    if (confirm('Reset the editor to the default template?')) {
      setHtmlContent(defaultHtml);
    }
  };

  const lineCount = htmlContent.split('\n').length;
  const sizeKb = (new Blob([htmlContent]).size / 1024).toFixed(1);

  return (
    <div className="h-screen bg-background text-foreground overflow-hidden flex flex-col">
      {/* Top bar */}
      <header className="bg-card border-b border-border px-4 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <HugeiconsIcon icon={CodeIcon} className="w-4 h-4 text-primary" />
          </div>
          <div className="leading-tight">
            <span className="font-semibold block">Email Preview</span>
            <span className="text-xs text-muted-foreground">Live HTML email designer</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2">
                <HugeiconsIcon icon={LayoutTable01Icon} className="w-4 h-4" />
                Templates
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              {templates.map((t) => (
                <DropdownMenuItem key={t.id} onSelect={() => applyTemplate(t.id)}>
                  <div className="flex flex-col">
                    <span className="font-medium">{t.name}</span>
                    <span className="text-xs text-muted-foreground">{t.description}</span>
                  </div>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            title="Toggle theme"
          >
            <HugeiconsIcon icon={theme === 'dark' ? Sun03Icon : Moon02Icon} className="w-4 h-4" />
          </Button>
        </div>
      </header>

      <div className="flex flex-1 min-h-0">
        {/* Left Side - HTML Editor */}
        <div className="flex-1 flex flex-col border-r border-border overflow-hidden min-w-[300px] max-w-[70vw]">
          <div className="p-3 border-b border-border bg-card flex items-center justify-between">
            <div className="flex items-center gap-2">
              <HugeiconsIcon icon={CodeIcon} className="w-4 h-4 text-primary" />
              <h2 className="text-sm font-semibold">HTML Editor</h2>
              <span className="text-xs text-muted-foreground">
                {lineCount} lines · {sizeKb} KB
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" onClick={resetContent} title="Reset to default">
                <HugeiconsIcon icon={RefreshIcon} className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={downloadHtml} title="Download HTML">
                <HugeiconsIcon icon={Download01Icon} className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={copyToClipboard}>
                <HugeiconsIcon
                  icon={copied ? Tick02Icon : CopyIcon}
                  className={`w-4 h-4 mr-1 ${copied ? 'text-green-500' : ''}`}
                />
                {copied ? 'Copied!' : 'Copy'}
              </Button>
            </div>
          </div>

          <div className="flex-1 bg-card min-h-0">
            <Editor
              height="100%"
              language="html"
              theme={theme === 'dark' ? 'vs-dark' : 'light'}
              value={htmlContent}
              onChange={(value) => setHtmlContent(value || '')}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                lineNumbers: 'on',
                roundedSelection: false,
                scrollBeyondLastLine: false,
                automaticLayout: true,
                tabSize: 2,
                insertSpaces: true,
                wordWrap: 'on',
                folding: true,
                autoClosingBrackets: 'always',
                autoClosingQuotes: 'always',
                suggestOnTriggerCharacters: true,
                acceptSuggestionOnEnter: 'on',
                quickSuggestions: { other: true, comments: false, strings: true },
                parameterHints: { enabled: true },
                hover: { enabled: true },
              }}
            />
          </div>
        </div>

        {/* Right Side - Email Preview */}
        <div className="flex-1 flex flex-col bg-card min-w-[300px] max-w-[70vw]">
          <div className="p-3 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <HugeiconsIcon icon={EyeIcon} className="w-4 h-4 text-primary" />
              <h2 className="text-sm font-semibold">Live Preview</h2>
              <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                {selectedDevice.description}
              </span>
              {scale < 1 && (
                <span className="text-xs text-muted-foreground">
                  {Math.round(scale * 100)}%
                </span>
              )}
            </div>
            <Select value={selectedDevice.name} onValueChange={handleDeviceChange}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {deviceSizes.map((device) => (
                  <SelectItem key={device.name} value={device.name}>
                    <HugeiconsIcon icon={device.icon} className="w-4 h-4 shrink-0" />
                    <span className="font-medium">{device.name}</span>
                    <span className="text-xs text-muted-foreground ml-auto pl-2">
                      {device.description}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div
            ref={stageRef}
            className="flex-1 min-h-0 overflow-hidden flex items-center justify-center bg-muted/20 p-6"
          >
            {/* Reserve the scaled footprint so the frame stays centred. */}
            <div
              style={{
                width: selectedDevice.width * scale,
                height: selectedDevice.height * scale,
              }}
              className="relative"
            >
              <div
                style={{
                  width: selectedDevice.width,
                  height: selectedDevice.height,
                  transform: `scale(${scale})`,
                  transformOrigin: 'top left',
                }}
                className="absolute top-0 left-0 bg-white rounded-xl shadow-2xl ring-1 ring-black/10 overflow-hidden"
              >
                <iframe
                  srcDoc={htmlContent}
                  width={selectedDevice.width}
                  height={selectedDevice.height}
                  className="border-0 block"
                  title="Email Preview"
                  sandbox="allow-same-origin"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
