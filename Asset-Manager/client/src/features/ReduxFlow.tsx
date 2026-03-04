import { motion, AnimatePresence } from 'framer-motion';
import { useAppSelector, useAppDispatch, updateFieldValue } from '@/shared/store';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Activity, Database, Layout } from 'lucide-react';
import { useState, useEffect } from 'react';

export function ReduxFlow() {
  const dispatch = useAppDispatch();
  const slices = useAppSelector(state => state.playground.slices);
  const [activeAction, setActiveAction] = useState<string | null>(null);

  // Auto-clear animation
  useEffect(() => {
    if (activeAction) {
      const timer = setTimeout(() => setActiveAction(null), 1500);
      return () => clearTimeout(timer);
    }
  }, [activeAction]);

  const handleUpdate = (sliceId: string, fieldId: string, currentVal: any, type: string) => {
    let newVal = currentVal;
    if (type === 'string') newVal = currentVal + '!';
    if (type === 'number') newVal = Number(currentVal) + 1;
    if (type === 'boolean') newVal = !currentVal;

    setActiveAction(`UPDATE_${type.toUpperCase()}`);
    dispatch(updateFieldValue({ sliceId, fieldId, value: newVal }));
  };

  const nodeVariants = {
    idle: { scale: 1, borderColor: "rgba(30, 41, 59, 0.5)" },
    active: { scale: 1.05, borderColor: "rgb(59, 130, 246)", boxShadow: "0 0 20px rgba(59, 130, 246, 0.3)" }
  };

  const pathVariants = {
    idle: { opacity: 0.2 },
    active: { opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold flex items-center gap-2">
        <Activity className="w-5 h-5 text-primary" />
        Redux Data Flow Simulator
      </h2>

      <div className="relative bg-card/30 rounded-xl p-8 border border-border/50 overflow-hidden h-[400px] flex items-center justify-between">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

        {/* UI / Component Layer */}
        <motion.div 
          className="z-10 w-64 space-y-4"
          initial="idle"
          animate={activeAction ? "active" : "idle"}
        >
          <div className="bg-background border-2 border-border p-4 rounded-xl shadow-lg relative">
            <div className="absolute -top-3 left-4 bg-background px-2 text-xs font-bold text-muted-foreground flex items-center gap-1">
              <Layout className="w-3 h-3" /> UI / View
            </div>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              <p className="text-xs text-muted-foreground mb-4">Click to dispatch updates:</p>
              {slices.flatMap(s => s.fields.map(f => (
                <Button 
                  key={f.id} 
                  variant="outline" 
                  size="sm" 
                  className="w-full justify-between text-xs font-mono h-8"
                  onClick={() => handleUpdate(s.id, f.id, f.value, f.type)}
                >
                  <span>{f.key}</span>
                  <span className="text-primary truncate ml-2 max-w-[80px]">{String(f.value)}</span>
                </Button>
              )))}
              {slices.length === 0 && <div className="text-xs text-center p-2 text-muted-foreground">Add fields to start</div>}
            </div>
          </div>
        </motion.div>

        {/* Arrow 1 */}
        <div className="flex-1 flex justify-center items-center relative h-full">
           <motion.div 
            className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-primary/20 to-primary"
            initial={{ scaleX: 0, originX: 0 }}
            animate={activeAction ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
           <AnimatePresence>
            {activeAction && (
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: -20, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-bold font-mono absolute z-20"
              >
                {activeAction}
              </motion.div>
            )}
           </AnimatePresence>
           <ArrowRight className="w-6 h-6 text-muted-foreground absolute right-0" />
        </div>

        {/* Store / Reducer Layer */}
        <motion.div 
          className="z-10 w-72"
          variants={nodeVariants}
          initial="idle"
          animate={activeAction ? "active" : "idle"}
        >
          <div className="bg-background border-2 border-border p-4 rounded-xl shadow-lg relative h-full min-h-[200px] flex flex-col">
            <div className="absolute -top-3 left-4 bg-background px-2 text-xs font-bold text-muted-foreground flex items-center gap-1">
              <Database className="w-3 h-3" /> Redux Store
            </div>
            <pre className="text-xs flex-1 overflow-auto custom-scrollbar p-2 bg-muted/30 rounded mt-2 font-mono leading-relaxed">
              {JSON.stringify({ slices }, null, 2)}
            </pre>
          </div>
        </motion.div>
      </div>
      
      <p className="text-sm text-muted-foreground text-center">
        The Redux loop: <span className="text-foreground font-medium">View</span> triggers 
        <span className="text-foreground font-medium"> Action</span>, which flows through 
        <span className="text-foreground font-medium"> Reducer</span> to update 
        <span className="text-foreground font-medium"> Store</span>.
      </p>
    </div>
  );
}
