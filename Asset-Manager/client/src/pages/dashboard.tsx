import { useAppSelector } from '@/shared/store';
import { StateBuilder } from '@/features/StateBuilder';
import { ReduxFlow } from '@/features/ReduxFlow';
import { HistoryTimeline } from '@/features/HistoryTimeline';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';

export default function Dashboard() {
  const currentState = useAppSelector(state => state.playground);

  return (
    <div className="min-h-screen bg-background p-6 lg:p-10 space-y-8 max-w-[1600px] mx-auto">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-6"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
            <Terminal className="w-8 h-8 text-primary" />
            System Design Playground
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Interactive visualization of frontend state management architectures.
          </p>
        </div>
      </motion.div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Builder & History */}
        <div className="lg:col-span-4 space-y-8">
          <section className="bg-card/50 backdrop-blur border border-border rounded-xl p-6">
            <StateBuilder />
          </section>
          <section className="bg-card/50 backdrop-blur border border-border rounded-xl p-6">
            <HistoryTimeline />
          </section>
        </div>

        {/* Right Column: Visualization */}
        <div className="lg:col-span-8">
          <section className="bg-card border border-border rounded-xl p-6 shadow-xl shadow-black/20 sticky top-6">
            <ReduxFlow />
          </section>
        </div>
      </div>
    </div>
  );
}
