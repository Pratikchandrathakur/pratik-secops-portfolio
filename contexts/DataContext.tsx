import React, { createContext, useContext } from 'react';
import { Project, Certification, Experience } from '../types';
import { PROJECTS, CERTIFICATIONS, EXPERIENCE_DATA } from '../constants';

// Portfolio content lives in constants.ts and ships with each deploy.
// Edit constants.ts and redeploy to change what visitors see.
interface DataContextType {
  projects: Project[];
  certifications: Certification[];
  experience: Experience[];
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <DataContext.Provider value={{ projects: PROJECTS, certifications: CERTIFICATIONS, experience: EXPERIENCE_DATA }}>
    {children}
  </DataContext.Provider>
);

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
