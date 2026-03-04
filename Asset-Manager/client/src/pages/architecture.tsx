import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { create } from 'zustand';
import { configureStore, createSlice } from '@reduxjs/toolkit';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { Scale, FileCode, CheckCircle2 } from 'lucide-react';

// === ZUSTAND SETUP ===
interface ZustandStore {
  count: number;
  increment: () => void;
  decrement: () => void;
}
const useZustandStore = create<ZustandStore>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
}));

// === REDUX SETUP (Local instance for demo) ===
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: state => { state.value += 1 },
    decrement: state => { state.value -= 1 },
  },
});
const reduxStore = configureStore({ reducer: { counter: counterSlice.reducer } });

// === Components ===

function ZustandCounter() {
  const { count, increment, decrement } = useZustandStore();
  return (
    <div className="flex flex-col items-center p-6 space-y-4">
      <div className="text-4xl font-bold font-mono">{count}</div>
      <div className="flex gap-2">
        <Button variant="outline" onClick={decrement}>-</Button>
        <Button onClick={increment}>+</Button>
      </div>
    </div>
  );
}

function ReduxCounter() {
  const count = useSelector((state: any) => state.counter.value);
  const dispatch = useDispatch();
  return (
    <div className="flex flex-col items-center p-6 space-y-4">
      <div className="text-4xl font-bold font-mono text-blue-500">{count}</div>
      <div className="flex gap-2">
        <Button variant="outline" onClick={() => dispatch(counterSlice.actions.decrement())}>-</Button>
        <Button onClick={() => dispatch(counterSlice.actions.increment())} className="bg-blue-600 hover:bg-blue-700">+</Button>
      </div>
    </div>
  );
}

export default function ArchitectureComparison() {
  return (
    <div className="min-h-screen bg-background p-6 lg:p-10 space-y-8 max-w-[1200px] mx-auto">
      <div className="mb-8 text-center space-y-4">
        <Badge variant="outline" className="px-4 py-1 text-sm border-primary/50 text-primary uppercase tracking-widest">Architecture Battle</Badge>
        <h1 className="text-4xl font-bold tracking-tight">Redux Toolkit vs Zustand</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Comparing the two most popular React state management libraries side-by-side.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Redux Column */}
        <Card className="border-blue-500/20 shadow-lg shadow-blue-500/5">
          <CardHeader>
            <CardTitle className="text-blue-500 text-2xl">Redux Toolkit</CardTitle>
            <CardDescription>Flux architecture. Single immutable store.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-card border border-border rounded-lg">
              <Provider store={reduxStore}>
                <ReduxCounter />
              </Provider>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-semibold flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500"/> Pros</h4>
              <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1 ml-2">
                <li>DevTools integration is legendary</li>
                <li>Strict structure scales well for massive teams</li>
                <li>Middleware ecosystem (Saga, Thunk, Persist)</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Zustand Column */}
        <Card className="border-yellow-500/20 shadow-lg shadow-yellow-500/5">
          <CardHeader>
            <CardTitle className="text-yellow-500 text-2xl">Zustand</CardTitle>
            <CardDescription>Minimalist. Hook-based stores.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-card border border-border rounded-lg">
              <ZustandCounter />
            </div>

             <div className="space-y-2">
              <h4 className="font-semibold flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500"/> Pros</h4>
              <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1 ml-2">
                <li>Incredibly simple API (no Providers needed)</li>
                <li>Less boilerplate</li>
                <li>Transient state updates (non-reactive)</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileCode className="w-5 h-5" /> Code Comparison
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="redux" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="redux">Redux Toolkit</TabsTrigger>
              <TabsTrigger value="zustand">Zustand</TabsTrigger>
            </TabsList>
            <TabsContent value="redux" className="mt-4">
              <pre className="text-xs bg-muted p-4 rounded-lg overflow-x-auto">
{`// 1. Create Slice
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: state => { state.value += 1 },
    decrement: state => { state.value -= 1 },
  },
});

// 2. Configure Store
const store = configureStore({ 
  reducer: { counter: counterSlice.reducer } 
});

// 3. Use in Component
function Counter() {
  const count = useSelector(state => state.counter.value);
  const dispatch = useDispatch();
  return <button onClick={() => dispatch(increment())}>+</button>
}`}
              </pre>
            </TabsContent>
            <TabsContent value="zustand" className="mt-4">
              <pre className="text-xs bg-muted p-4 rounded-lg overflow-x-auto">
{`// 1. Create Store Hook
const useStore = create(set => ({
  count: 0,
  increment: () => set(state => ({ count: state.count + 1 })),
  decrement: () => set(state => ({ count: state.count - 1 })),
}));

// 2. Use in Component
function Counter() {
  // Selects specific slice - prevents unnecessary re-renders automatically
  const { count, increment } = useStore();
  return <button onClick={increment}>+</button>
}

// No Provider wrapper needed!`}
              </pre>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
