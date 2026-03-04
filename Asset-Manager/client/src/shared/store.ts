import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';

// === Dynamic Playground Slice ===
// This simulates a dynamic redux setup where users can add fields
interface Field {
  id: string;
  key: string;
  type: 'string' | 'number' | 'boolean';
  value: string | number | boolean;
}

interface SliceConfig {
  id: string;
  name: string;
  fields: Field[];
}

interface PlaygroundState {
  slices: SliceConfig[];
  history: { timestamp: number; action: string; diff: string }[];
}

const initialState: PlaygroundState = {
  slices: [
    {
      id: '1',
      name: 'user',
      fields: [
        { id: 'f1', key: 'name', type: 'string', value: 'Alice' },
        { id: 'f2', key: 'isAdmin', type: 'boolean', value: false }
      ]
    }
  ],
  history: []
};

const playgroundSlice = createSlice({
  name: 'playground',
  initialState,
  reducers: {
    addSlice: (state, action: PayloadAction<string>) => {
      state.slices.push({
        id: crypto.randomUUID(),
        name: action.payload,
        fields: []
      });
      state.history.unshift({
        timestamp: Date.now(),
        action: `ADD_SLICE: ${action.payload}`,
        diff: `+ Slice [${action.payload}]`
      });
    },
    addField: (state, action: PayloadAction<{ sliceId: string; key: string; type: Field['type']; value: any }>) => {
      const slice = state.slices.find(s => s.id === action.payload.sliceId);
      if (slice) {
        slice.fields.push({
          id: crypto.randomUUID(),
          key: action.payload.key,
          type: action.payload.type,
          value: action.payload.value
        });
        state.history.unshift({
          timestamp: Date.now(),
          action: `ADD_FIELD: ${slice.name}.${action.payload.key}`,
          diff: `+ Field ${action.payload.key}: ${action.payload.value}`
        });
      }
    },
    updateFieldValue: (state, action: PayloadAction<{ sliceId: string; fieldId: string; value: any }>) => {
      const slice = state.slices.find(s => s.id === action.payload.sliceId);
      if (slice) {
        const field = slice.fields.find(f => f.id === action.payload.fieldId);
        if (field) {
          const oldValue = field.value;
          field.value = action.payload.value;
          state.history.unshift({
            timestamp: Date.now(),
            action: `UPDATE: ${slice.name}.${field.key}`,
            diff: `${oldValue} -> ${action.payload.value}`
          });
        }
      }
    },
    loadSnapshot: (state, action: PayloadAction<PlaygroundState>) => {
      state.slices = action.payload.slices;
      state.history = action.payload.history;
    },
    clearHistory: (state) => {
      state.history = [];
    }
  }
});

export const { addSlice, addField, updateFieldValue, loadSnapshot, clearHistory } = playgroundSlice.actions;

export const store = configureStore({
  reducer: {
    playground: playgroundSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
