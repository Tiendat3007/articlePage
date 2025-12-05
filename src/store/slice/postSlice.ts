import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { ArticleType } from "../../utils/type";

interface PostsState {
  data: ArticleType[];
  error: string | null;
}

const initialState: PostsState = {
  data: [],
  error: null,
};

// 🔹 Lấy tất cả bài viết
export const fetchPosts = createAsyncThunk("posts/fetchPosts", async () => {
  const res = await axios.get("http://localhost:3000/articles");
  return res.data;
});

// 🔹 Thêm bài viết
export const addPosts = createAsyncThunk(
  "posts/addPosts",
  async (newPost: ArticleType) => {
    const res = await axios.post("http://localhost:3000/articles", newPost);
    return res.data;
  }
);

// 🔹 Cập nhật bài viết
export const updatePost = createAsyncThunk(
  "posts/updatePost",
  async (updatedPost: ArticleType) => {
    const res = await axios.put(
      `http://localhost:3000/articles/${updatedPost.id}`,
      updatedPost
    );
    return res.data;
  }
);

// 🔹 Xóa bài viết
export const deletePost = createAsyncThunk(
  "posts/deletePost",
  async (id: number | string) => {
    await axios.delete(`http://localhost:3000/articles/${+id}`);
    return id;
  }
);

const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchPosts.pending, (state) => {
      state.error = null;
    });
    builder.addCase(fetchPosts.fulfilled, (state, action) => {
      const newData = action.payload;
      if (JSON.stringify(state.data) !== JSON.stringify(newData)) {
        state.data = newData;
      }
    });
    builder.addCase(fetchPosts.rejected, (state, action) => {
      state.error = action.error.message || "Lỗi tải dữ liệu";
    });

    // ===== ADD =====
    builder.addCase(addPosts.fulfilled, (state, action) => {
      state.data.push(action.payload);
    });

    // ===== UPDATE =====
    builder.addCase(updatePost.fulfilled, (state, action) => {
      const index = state.data.findIndex((p) => p.id === action.payload.id);
      if (index !== -1) {
        state.data[index] = action.payload;
      }
    });

    // ===== DELETE =====
    builder.addCase(deletePost.fulfilled, (state, action) => {
      state.data = state.data.filter((p) => p.id !== action.payload);
    });
  },
});

export default postSlice.reducer;
