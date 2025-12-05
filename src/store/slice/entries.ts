import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { EntriesType } from "../../utils/type";

interface EntryState {
  data: EntriesType[];
  error: string | null;
}

const initialState: EntryState = {
  data: [],
  error: null,
};

export const fetchEntries = createAsyncThunk(
  "entries/fetchEntries",
  async () => {
    const res = await axios.get("http://localhost:3000/entries");
    return res.data.map((item: EntriesType) => ({
      id: item.id,
      name: item.name,
    }));
  }
);

export const addEntries = createAsyncThunk(
  "entries/addEntries",
  async (newEntry: EntriesType) => {
    const res = await axios.post("http://localhost:3000/entries", newEntry);
    return res.data;
  }
);

export const updateEntry = createAsyncThunk(
  "entries/updateEntry",
  async (updatedEntry: EntriesType) => {
    const res = await axios.put(
      `http://localhost:3000/entries/${updatedEntry.id}`,
      updatedEntry
    );
    return res.data;
  }
);

export const deleteEntry = createAsyncThunk(
  "entries/deleteEntry",
  async (id: string) => {
    await axios.delete(`http://localhost:3000/entries/${id}`);
    return id;
  }
);

const entrySlice = createSlice({
  name: "entries",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    
    builder.addCase(fetchEntries.pending, (state) => {
      state.error = null;
    });
    builder.addCase(fetchEntries.fulfilled, (state, action) => {
      const newData = action.payload;
      if (JSON.stringify(state.data) !== JSON.stringify(newData)) {
        state.data = newData;
      }
    });
    builder.addCase(fetchEntries.rejected, (state, action) => {
      state.error = action.error.message || "Lỗi tải dữ liệu entries";
    });

    
    builder.addCase(addEntries.fulfilled, (state, action) => {
      state.data.push(action.payload);
    });


    builder.addCase(updateEntry.fulfilled, (state, action) => {
      const index = state.data.findIndex((item) => item.id === action.payload.id);
      if (index !== -1) {
        state.data[index] = action.payload;
      }
    });

    
    builder.addCase(deleteEntry.fulfilled, (state, action) => {
      state.data = state.data.filter((item) => item.id !== action.payload);
    });
  },
});

export default entrySlice.reducer;
