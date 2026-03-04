import { useState } from 'react';
import { useAppDispatch, useAppSelector, addSlice, addField } from '@/shared/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Layers, Type } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

export function StateBuilder() {
  const dispatch = useAppDispatch();
  const slices = useAppSelector(state => state.playground.slices);
  const [isAddingSlice, setIsAddingSlice] = useState(false);
  const [newSliceName, setNewSliceName] = useState('');

  const [activeSliceId, setActiveSliceId] = useState<string | null>(null);
  const [newFieldKey, setNewFieldKey] = useState('');
  const [newFieldType, setNewFieldType] = useState<'string' | 'number' | 'boolean'>('string');
  const [newFieldValue, setNewFieldValue] = useState('');

  const handleAddSlice = () => {
    if (newSliceName.trim()) {
      dispatch(addSlice(newSliceName));
      setNewSliceName('');
      setIsAddingSlice(false);
    }
  };

  const handleAddField = () => {
    if (activeSliceId && newFieldKey.trim()) {
      let value: any = newFieldValue;
      if (newFieldType === 'number') value = Number(newFieldValue);
      if (newFieldType === 'boolean') value = newFieldValue === 'true';

      dispatch(addField({
        sliceId: activeSliceId,
        key: newFieldKey,
        type: newFieldType,
        value
      }));
      setNewFieldKey('');
      setNewFieldValue('');
      setActiveSliceId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Layers className="w-5 h-5 text-primary" />
          State Schema Builder
        </h2>
        <Dialog open={isAddingSlice} onOpenChange={setIsAddingSlice}>
          <DialogTrigger asChild>
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" /> Add Slice
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Redux Slice</DialogTitle>
            </DialogHeader>
            <div className="py-4">
              <Label htmlFor="sliceName">Slice Name</Label>
              <Input
                id="sliceName"
                value={newSliceName}
                onChange={(e) => setNewSliceName(e.target.value)}
                placeholder="e.g. cart, settings"
                className="mt-2"
              />
            </div>
            <DialogFooter>
              <Button onClick={handleAddSlice}>Create Slice</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {slices.map((slice) => (
          <Card key={slice.id} className="border-border/50 bg-card/50 backdrop-blur-sm shadow-sm hover:border-primary/50 transition-colors">
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-mono text-muted-foreground uppercase tracking-wider">
                {slice.name} slice
              </CardTitle>
              <Dialog open={activeSliceId === slice.id} onOpenChange={(open) => setActiveSliceId(open ? slice.id : null)}>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Plus className="w-4 h-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add Field to {slice.name}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label>Field Key</Label>
                      <Input
                        value={newFieldKey}
                        onChange={(e) => setNewFieldKey(e.target.value)}
                        placeholder="e.g. items, isLoading"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Type</Label>
                        <Select value={newFieldType} onValueChange={(v: any) => setNewFieldType(v)}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="string">String</SelectItem>
                            <SelectItem value="number">Number</SelectItem>
                            <SelectItem value="boolean">Boolean</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Initial Value</Label>
                        <Input
                          value={newFieldValue}
                          onChange={(e) => setNewFieldValue(e.target.value)}
                          placeholder="Value..."
                        />
                      </div>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={handleAddField}>Add Field</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              {slice.fields.length === 0 ? (
                <div className="text-sm text-muted-foreground italic p-2 border border-dashed rounded bg-background/50">
                  No fields defined. Add one to start tracking state.
                </div>
              ) : (
                <div className="space-y-2">
                  {slice.fields.map((field) => (
                    <div key={field.id} className="flex items-center justify-between p-2 rounded bg-background/50 border border-border/50 text-sm font-mono">
                      <div className="flex items-center gap-2">
                        <Type className="w-3 h-3 text-muted-foreground" />
                        <span className="text-foreground">{field.key}</span>
                        <span className="text-xs text-muted-foreground">:{field.type}</span>
                      </div>
                      <span className="text-accent">{String(field.value)}</span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
