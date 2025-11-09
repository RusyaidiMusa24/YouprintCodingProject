// store/animeSearchSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { JikanSearchEntry } from "../api/jikan.types";

interface AnimeSearchState {
  query: string;
  results: JikanSearchEntry[];
}

const initialState: AnimeSearchState = {
  query: "",
  results: [],
};

export const animeSearchSlice = createSlice({
  name: "animeSearch",
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>) {
      state.query = action.payload;
    },
    setResults(state, action: PayloadAction<JikanSearchEntry[]>) {
      state.results = action.payload;
    },
    clearSearch(state) {
      state.query = "";
      state.results = [];
    },
  },
});

export const { setQuery, setResults, clearSearch } = animeSearchSlice.actions;
export default animeSearchSlice.reducer;
