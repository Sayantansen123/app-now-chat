import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  isSidebarOpen: boolean;
  activeSection: 'chat' | 'stories' | 'profile' | 'files';
  theme: 'light' | 'dark';
  isFileUploadOpen: boolean;
}

const initialState: UiState = {
  isSidebarOpen: true,
  activeSection: 'chat',
  theme: 'dark',
  isFileUploadOpen: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.isSidebarOpen = !state.isSidebarOpen;
    },
    setActiveSection: (state, action: PayloadAction<UiState['activeSection']>) => {
      state.activeSection = action.payload;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    setFileUploadOpen: (state, action: PayloadAction<boolean>) => {
      state.isFileUploadOpen = action.payload;
    },
  },
});

export const { toggleSidebar, setActiveSection, toggleTheme, setFileUploadOpen } = uiSlice.actions;
export default uiSlice.reducer;