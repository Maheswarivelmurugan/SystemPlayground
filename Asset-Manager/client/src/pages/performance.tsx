import { useState, useMemo, memo } from 'react';
import { useRenderCount } from '@/hooks/use-render-count';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Loader2, Activity } from 'lucide-react';

// === Heavy Component Simulation ===
const HeavyList = memo(({ items, simulateLag }: { items: number[], simulateLag: boolean }) => {
  const renderCount = useRenderCount();
  
  if (simulateLag) {
    // Artificial slowdown
    const start = performance.now();
    while (performance.now() - start < 20) {
      // blocking main thread for 20ms
    }
  }

  return (
    <div className="p-4 border rounded bg-background/50 text-xs font-mono">
      <div className="mb-2 text-muted-foreground">List Render Count: <span className="text-primary font-bold">{renderCount}</span></div>
      <div className="grid grid-cols-5 gap-1 max-h-40 overflow-y-auto custom-scrollbar">
        {items.map(i => (
          <div key={i} className="p-1 bg-muted/30 text-center rounded">{i}</div>
        ))}
      </div>
    </div>
  );
});

export default function PerformanceDemo() {
  const [count, setCount] = useState(0);
  const [items] = useState(Array.from({ length: 500 }, (_, i) => i));
  const [useMemoization, setUseMemoization] = useState(true);
  const [simulateLag, setSimulateLag] = useState(false);
  const [metrics, setMetrics] = useState<{ time: number, duration: number }[]>([]);

  // This prop will change on every render if not memoized, causing HeavyList to re-render
  const processedItems = useMemoization 
    ? useMemo(() => items.map(i => i * 2), [items])
    : items.map(i => i * 2);

  const triggerRender = () => {
    const start = performance.now();
    setCount(c => c + 1);
    
    // Defer metric update to let render happen first roughly
    setTimeout(() => {
      const end = performance.now();
      setMetrics(prev => [...prev.slice(-19), { time: count, duration: end - start }]);
    }, 0);
  };

  return (
    <div className="min-h-screen bg-background p-6 lg:p-10 space-y-8 max-w-[1200px] mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Rendering Performance</h1>
        <p className="text-muted-foreground text-lg">
          Visualize React render behavior and the impact of memoization.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Control Panel
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Use useMemo & memo</Label>
                <div className="text-xs text-muted-foreground">Prevents child re-renders</div>
              </div>
              <Switch checked={useMemoization} onCheckedChange={setUseMemoization} />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Simulate Lag</Label>
                <div className="text-xs text-muted-foreground">Adds 20ms blocking delay</div>
              </div>
              <Switch checked={simulateLag} onCheckedChange={setSimulateLag} />
            </div>

            <div className="pt-4">
              <Button onClick={triggerRender} className="w-full text-lg h-12">
                Trigger Parent Render ({count})
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Render Metrics (Duration ms)</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={metrics}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="time" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}ms`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
                  itemStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Line type="monotone" dataKey="duration" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Child Component Area</CardTitle>
        </CardHeader>
        <CardContent>
          <HeavyList items={processedItems} simulateLag={simulateLag} />
          <div className="mt-4 text-sm text-muted-foreground">
            {useMemoization 
              ? "✅ Memoization ON: Child component only renders once (count stays at 1) unless items change."
              : "❌ Memoization OFF: Child component re-renders every time parent state changes."}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
