import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { UserType } from "../../utils/type";



interface userState {
  data: UserType[];
  error: string | null;
}

const initialState: userState = {
  data: [],
  error: null,
};

export const fetchusers = createAsyncThunk(
  "users/fetchusers",
  async () => {
    const res = await axios.get("http://localhost:3000/users");
    return res.data;
  }
);

export const addUser = createAsyncThunk(
  "users/addUser",
  async (newUser: UserType) => {
    const res = await axios.post("http://localhost:3000/users", newUser);
    return res.data;
  }
);

export const updateUser = createAsyncThunk(
  "users/updateUser",
  async (updatedUser: UserType) => {
    const res = await axios.put(
      `http://localhost:3000/users/${updatedUser.id}`,
      updatedUser
    );
    return res.data;
  }
);

const userSilce = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchusers.pending, (state) => {
     
      state.error = null;
    });
  builder.addCase(fetchusers.fulfilled, (state, action) => {
  const newData = action.payload;
  if (JSON.stringify(state.data) !== JSON.stringify(newData)) {
    state.data = newData;
  }
});

    builder.addCase(fetchusers.rejected, (state, action) => {
      state.error = action.error.message || "Lỗi tải dữ liệu";
    });

    builder.addCase(addUser.fulfilled, (state, action) => {
      state.data.push(action.payload);
    });
       builder.addCase(updateUser.fulfilled, (state, action) => {
      const updated = action.payload;
      const index = state.data.findIndex((u) => u.id === updated.id);
      if (index !== -1) {
        state.data[index] = updated;
      }
    });
  },
  
});

export default userSilce.reducer;
