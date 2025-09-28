// features/people/peopleSlice.js
import { createSlice } from "@reduxjs/toolkit";

export const fetchEndpoint = (endpoint = "people/1") => async (dispatch) => {
  dispatch(fetchStart());
  try {
    const cleaned = endpoint.trim();
    // если введён полный URL — используем его, иначе добавляем базовый url
    const url = cleaned.startsWith("http")
      ? cleaned
      : `https://swapi.py4e.com/api/${cleaned.replace(/^\/+/g, "")}`;

    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
    const data = await res.json();
    dispatch(fetchSuccess(data));
  } catch (error) {
    dispatch(fetchError(error.message));
  }
};

const peopleSlice = createSlice({
  name: "people",
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {
    fetchStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchSuccess: (state, action) => {
      state.loading = false;
      state.data = action.payload;
    },
    fetchError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearData: (state) => {
      state.data = null;
      state.error = null;
      state.loading = false;
    },
  },
});

export const { fetchStart, fetchSuccess, fetchError, clearData } =
  peopleSlice.actions;
export default peopleSlice.reducer;
