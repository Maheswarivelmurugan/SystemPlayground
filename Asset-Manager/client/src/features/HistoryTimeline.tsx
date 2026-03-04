import { useAppSelector, useAppDispatch, clearHistory } from '@/shared/store';
import { ScrollArea } from '@/components/ui/scroll-area';
import { format } from 'date-fns';
import { History, Trash2, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HistoryTimeline() {
  const history = useAppSelector(state => state.playground.history);
  const dispatch = useAppDispatch();

  return (
    <div className="flex flex-col h-[500px]">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <History className="w-5 h-5 text-primary" />
          Time Travel
        </h2>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => dispatch(clearHistory())}
          className="text-muted-foreground hover:text-destructive"
        >
          <Trash2 className="w-4 h-4 mr-2" /> Clear
        </Button>
      </div>

      <div className="flex-1 bg-card border border-border rounded-xl overflow-hidden flex flex-col">
        <div className="bg-muted/30 p-3 border-b border-border text-xs font-mono flex justify-between">
          <span>ACTION LOG</span>
          <span>{history.length} EVENTS</span>
        </div>
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {history.length === 0 && (
              <div className="text-center text-muted-foreground py-8 text-sm">
                No actions recorded yet. Interact with the playground to generate history.
              </div>
            )}
            {history.map((entry, idx) => (
              <div key={idx} className="relative pl-6 pb-4 border-l border-border last:border-0 last:pb-0 group">
                <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-border group-hover:bg-primary transition-colors" />
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                  <span className="font-mono flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {format(entry.timestamp, 'HH:mm:ss.SSS')}
                  </span>
                  <span className="bg-primary/10 text-primary px-1.5 py-0.5 rounded font-bold">
                    {entry.action.split(':')[0]}
                  </span>
                </div>
                <div className="text-sm font-medium mb-1">
                  {entry.action.split(':')[1]?.trim() || entry.action}
                </div>
                <div className="text-xs font-mono text-muted-foreground bg-muted/50 p-2 rounded border border-border/50">
                  {entry.diff}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
