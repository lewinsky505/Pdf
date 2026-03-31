import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Image as ImageIcon, 
  Layout, 
  History, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Sun, 
  Moon,
  Layers,
  Bell,
  User as UserIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { User, PdfHistoryItem, ViewType, BuilderBlock } from './types';

// --- Components ---

const Sidebar = ({ activeView, setView, isOpen, toggle }: { activeView: ViewType, setView: (v: ViewType) => void, isOpen: boolean, toggle: () => void }) => {
  const menuItems: { id: ViewType, label: string, icon: any }[] = [
    { id: 'text', label: 'Text to PDF', icon: FileText },
    { id: 'image', label: 'Image to PDF', icon: ImageIcon },
    { id: 'combined', label: 'Combined Builder', icon: Layout },
    { id: 'history', label: 'History', icon: History },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      <div 
        className={cn(
          "fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={toggle}
      />
      <aside className={cn(
        "fixed lg:static inset-y-0 left-0 w-64 bg-card border-r border-border z-50 transition-transform duration-300 lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 flex items-center gap-3 text-primary font-bold text-xl">
          <Layers className="w-8 h-8" />
          <span>PDF STUDIO</span>
        </div>
        
        <nav className="mt-6 px-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { setView(item.id); if (window.innerWidth < 1024) toggle(); }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                activeView === item.id 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-8 left-0 w-full px-4">
          <button 
            onClick={() => window.location.reload()}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-destructive hover:bg-destructive/10 transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

const Navbar = ({ toggleSidebar, theme, toggleTheme, user }: { toggleSidebar: () => void, theme: string, toggleTheme: () => void, user: User }) => {
  return (
    <header className="h-20 border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-30 px-6 flex items-center justify-between">
      <button onClick={toggleSidebar} className="lg:hidden p-2 hover:bg-accent rounded-lg">
        <Menu className="w-6 h-6" />
      </button>

      <div className="flex items-center gap-4 ml-auto">
        <button onClick={toggleTheme} className="p-2 hover:bg-accent rounded-full transition-colors">
          {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
        <button className="p-2 hover:bg-accent rounded-full transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-card" />
        </button>
        
        <div className="h-8 w-[1px] bg-border mx-2" />
        
        <div className="flex items-center gap-3 pl-2">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold">{user.name}</p>
            <p className="text-xs text-muted-foreground">Pro Plan</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
            <UserIcon className="w-5 h-5 text-primary" />
          </div>
        </div>
      </div>
    </header>
  );
};

// --- Views ---

const TextToPdfView = ({ onGenerate }: { onGenerate: (filename: string, content: string) => void }) => {
  const [content, setContent] = useState('');
  const [filename, setFilename] = useState('MyDocument.pdf');

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-border bg-muted/30 flex flex-wrap gap-2">
          {/* Mock Toolbar */}
          {['Bold', 'Italic', 'Underline', 'Left', 'Center', 'Right'].map(tool => (
            <button key={tool} className="px-3 py-1.5 text-xs font-medium bg-background border border-border rounded-md hover:bg-accent">
              {tool}
            </button>
          ))}
        </div>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Start typing your professional document here..."
          className="w-full min-h-[400px] p-8 bg-background outline-none resize-none text-lg leading-relaxed"
        />
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col md:flex-row gap-4 items-end">
        <div className="flex-1 w-full">
          <label className="text-sm font-medium mb-2 block">Filename</label>
          <input 
            type="text" 
            value={filename}
            onChange={(e) => setFilename(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary/20 outline-none"
          />
        </div>
        <button 
          onClick={() => onGenerate(filename, content)}
          className="w-full md:w-auto px-8 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
        >
          Generate PDF
        </button>
      </div>
    </div>
  );
};

const ImageToPdfView = ({ onGenerate }: { onGenerate: (images: string[]) => void }) => {
  const [images, setImages] = useState<string[]>([]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []) as File[];
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (f) => {
        if (f.target?.result) setImages(prev => [...prev, f.target!.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div 
        onClick={() => document.getElementById('img-input')?.click()}
        className="border-2 border-dashed border-border rounded-3xl p-12 text-center hover:border-primary hover:bg-primary/5 transition-all cursor-pointer group"
      >
        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
          <ImageIcon className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-xl font-bold mb-2">Upload Images</h3>
        <p className="text-muted-foreground">Drag and drop or click to browse JPG, PNG</p>
        <input id="img-input" type="file" multiple accept="image/*" className="hidden" onChange={handleUpload} />
      </div>

      {images.length > 0 && (
        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-6">
            {images.map((img, i) => (
              <div key={i} className="relative aspect-square rounded-xl overflow-hidden border border-border group">
                <img src={img} className="w-full h-full object-cover" />
                <button 
                  onClick={() => setImages(images.filter((_, idx) => idx !== i))}
                  className="absolute top-2 right-2 p-1.5 bg-destructive text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center">
            <p className="text-sm font-medium">{images.length} images selected</p>
            <button 
              onClick={() => onGenerate(images)}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all"
            >
              Convert to PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const CombinedBuilderView = ({ onGenerate }: { onGenerate: (blocks: BuilderBlock[]) => void }) => {
  const [blocks, setBlocks] = useState<BuilderBlock[]>([]);

  const addBlock = (type: 'text' | 'image') => {
    setBlocks([...blocks, { id: Date.now().toString(), type, content: '' }]);
  };

  const updateBlock = (id: string, content: string) => {
    setBlocks(blocks.map(b => b.id === id ? { ...b, content } : b));
  };

  const handleImage = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] as File | undefined;
    if (file) {
      const reader = new FileReader();
      reader.onload = (f) => updateBlock(id, f.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="grid lg:grid-cols-[300px_1fr] gap-8 max-w-6xl mx-auto">
      <div className="space-y-4">
        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold mb-4">Add Content</h3>
          <div className="space-y-3">
            <button 
              onClick={() => addBlock('text')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border border-border hover:bg-accent transition-all text-sm font-medium"
            >
              <FileText className="w-4 h-4 text-primary" /> Text Block
            </button>
            <button 
              onClick={() => addBlock('image')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border border-border hover:bg-accent transition-all text-sm font-medium"
            >
              <ImageIcon className="w-4 h-4 text-primary" /> Image Block
            </button>
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold mb-2">Structure</h3>
          <p className="text-xs text-muted-foreground mb-4">Drag to reorder (Coming soon)</p>
          <div className="space-y-2">
            {blocks.map((b, i) => (
              <div key={b.id} className="p-3 bg-muted/50 rounded-lg text-xs font-medium flex items-center justify-between">
                <span>{i + 1}. {b.type.toUpperCase()}</span>
                <button onClick={() => setBlocks(blocks.filter(x => x.id !== b.id))}><X className="w-3 h-3" /></button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {blocks.length === 0 ? (
          <div className="h-[400px] border-2 border-dashed border-border rounded-3xl flex flex-col items-center justify-center text-muted-foreground">
            <Layout className="w-12 h-12 mb-4 opacity-20" />
            <p>Your canvas is empty. Add blocks to start building.</p>
          </div>
        ) : (
          <>
            {blocks.map((block) => (
              <div key={block.id} className="bg-card border border-border rounded-2xl p-6 shadow-sm relative group">
                <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                {block.type === 'text' ? (
                  <textarea
                    placeholder="Enter block text..."
                    value={block.content}
                    onChange={(e) => updateBlock(block.id, e.target.value)}
                    className="w-full min-h-[120px] bg-transparent outline-none resize-none text-lg"
                  />
                ) : (
                  <div className="space-y-4">
                    <input type="file" accept="image/*" onChange={(e) => handleImage(block.id, e)} className="text-sm" />
                    {block.content && <img src={block.content} className="max-h-[200px] rounded-xl border border-border" />}
                  </div>
                )}
              </div>
            ))}
            <div className="flex justify-end">
              <button 
                onClick={() => onGenerate(blocks)}
                className="px-10 py-4 bg-primary text-primary-foreground rounded-xl font-bold hover:bg-primary/90 transition-all shadow-xl shadow-primary/20"
              >
                Export Combined PDF
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const HistoryView = ({ history }: { history: PdfHistoryItem[] }) => {
  return (
    <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden max-w-5xl mx-auto">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-muted/30 border-b border-border">
              <th className="px-6 py-4 text-sm font-semibold">Filename</th>
              <th className="px-6 py-4 text-sm font-semibold">Type</th>
              <th className="px-6 py-4 text-sm font-semibold">Date</th>
              <th className="px-6 py-4 text-sm font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {history.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-muted-foreground">No exports found.</td>
              </tr>
            ) : (
              history.map((item) => (
                <tr key={item.id} className="hover:bg-muted/20 transition-colors">
                  <td className="px-6 py-4 font-medium">{item.filename}</td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                      {item.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {new Date(item.timestamp).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-1.5 text-green-500 text-sm font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                      Completed
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<ViewType>('text');
  const [theme, setTheme] = useState('dark');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [history, setHistory] = useState<PdfHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('pdf_user');
    const savedHistory = localStorage.getItem('pdf_history');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
    
    const savedTheme = localStorage.getItem('pdf_theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.classList.toggle('dark', savedTheme === 'dark');
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser = { email: 'admin@pdfstudio.pro', name: 'Admin User' };
    setUser(newUser);
    setIsLoggedIn(true);
    localStorage.setItem('pdf_user', JSON.stringify(newUser));
  };

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('pdf_theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  const saveToHistory = (filename: string, type: PdfHistoryItem['type']) => {
    const newItem: PdfHistoryItem = {
      id: Date.now().toString(),
      filename,
      type,
      timestamp: Date.now()
    };
    const newHistory = [newItem, ...history];
    setHistory(newHistory);
    localStorage.setItem('pdf_history', JSON.stringify(newHistory));
  };

  const generatePdf = async (type: PdfHistoryItem['type'], data: any) => {
    setIsLoading(true);
    try {
      // Import jsPDF dynamically to ensure it's loaded
      const { jsPDF } = await import('jspdf');
      const doc = new jsPDF();
      let filename = 'document.pdf';

      if (type === 'text') {
        const { filename: name, content } = data;
        filename = name;
        const splitText = doc.splitTextToSize(content, 180);
        doc.text(splitText, 15, 20);
      } else if (type === 'image') {
        data.forEach((img: string, i: number) => {
          if (i > 0) doc.addPage();
          const pageWidth = doc.internal.pageSize.getWidth();
          const pageHeight = doc.internal.pageSize.getHeight();
          doc.addImage(img, 'JPEG', 0, 0, pageWidth, pageHeight);
        });
        filename = 'images.pdf';
      } else if (type === 'combined') {
        let y = 20;
        data.forEach((block: BuilderBlock) => {
          if (block.type === 'text') {
            const splitText = doc.splitTextToSize(block.content, 180);
            doc.text(splitText, 15, y);
            y += (splitText.length * 7) + 10;
          } else if (block.type === 'image' && block.content) {
            if (y > 220) { doc.addPage(); y = 20; }
            doc.addImage(block.content, 'JPEG', 15, y, 60, 60);
            y += 70;
          }
          if (y > 270) { doc.addPage(); y = 20; }
        });
        filename = 'combined.pdf';
      }

      doc.save(filename);
      saveToHistory(filename, type);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-background to-background">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md glass p-10 rounded-[32px] shadow-2xl"
        >
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-primary rounded-3xl flex items-center justify-center shadow-2xl shadow-primary/40">
              <Layers className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-center mb-2">PDF Studio Pro</h1>
          <p className="text-center text-muted-foreground mb-10">Premium PDF Suite for Professionals</p>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium ml-1">Email Address</label>
              <input 
                type="email" 
                defaultValue="admin@pdfstudio.pro"
                className="w-full px-5 py-4 rounded-2xl border border-border bg-background focus:ring-4 focus:ring-primary/10 outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium ml-1">Password</label>
              <input 
                type="password" 
                defaultValue="••••••••"
                className="w-full px-5 py-4 rounded-2xl border border-border bg-background focus:ring-4 focus:ring-primary/10 outline-none transition-all"
              />
            </div>
            <button className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-bold text-lg hover:bg-primary/90 transition-all shadow-xl shadow-primary/20">
              Sign In to Dashboard
            </button>
          </form>
          
          <p className="text-center text-sm text-muted-foreground mt-8">
            Don't have an account? <span className="text-primary font-bold cursor-pointer">Start Free Trial</span>
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar 
        activeView={view} 
        setView={setView} 
        isOpen={isSidebarOpen} 
        toggle={() => setIsSidebarOpen(!isSidebarOpen)} 
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar 
          toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
          theme={theme} 
          toggleTheme={toggleTheme}
          user={user!}
        />
        
        <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="mb-10">
                <h2 className="text-3xl font-bold capitalize mb-2">{view.replace('-', ' ')}</h2>
                <p className="text-muted-foreground">Manage and create your professional PDF documents.</p>
              </div>

              {view === 'text' && <TextToPdfView onGenerate={(filename, content) => generatePdf('text', { filename, content })} />}
              {view === 'image' && <ImageToPdfView onGenerate={(images) => generatePdf('image', images)} />}
              {view === 'combined' && <CombinedBuilderView onGenerate={(blocks) => generatePdf('combined', blocks)} />}
              {view === 'history' && <HistoryView history={history} />}
              {view === 'settings' && (
                <div className="max-w-2xl space-y-6">
                  <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
                    <h3 className="text-xl font-bold mb-6">Profile Settings</h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 p-4 bg-muted/30 rounded-xl">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <UserIcon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <p className="font-bold">{user?.name}</p>
                          <p className="text-sm text-muted-foreground">{user?.email}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
                    <h3 className="text-xl font-bold mb-6">Preferences</h3>
                    <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                      <div>
                        <p className="font-bold">Dark Mode</p>
                        <p className="text-sm text-muted-foreground">Adjust the application theme</p>
                      </div>
                      <button 
                        onClick={toggleTheme}
                        className={cn(
                          "w-12 h-6 rounded-full transition-colors relative",
                          theme === 'dark' ? "bg-primary" : "bg-muted"
                        )}
                      >
                        <div className={cn(
                          "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                          theme === 'dark' ? "left-7" : "left-1"
                        )} />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {isLoading && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[100] flex flex-col items-center justify-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
          <p className="font-bold text-xl animate-pulse">Generating your PDF...</p>
        </div>
      )}
    </div>
  );
}
