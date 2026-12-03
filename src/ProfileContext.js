import { createContext, useContext } from 'react';
export const ProfileContext = createContext(null);
export const useProfile = () => useContext(ProfileContext);
export const PROFILE_KEY = '@little-lemon/profile';
