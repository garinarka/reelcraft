import React, { createContext, useContext } from 'react';
import type { BrandPack } from '../schema/brand.schema.js';
import { ensureBrandFontsLoaded } from './fonts.js';

const BrandContext = createContext<BrandPack | null>(null);

export interface BrandProviderProps {
  brand: BrandPack;
  children: React.ReactNode;
}

export const BrandProvider: React.FC<BrandProviderProps> = ({ brand, children }) => {
  ensureBrandFontsLoaded(brand.id);
  return <BrandContext.Provider value={brand}>{children}</BrandContext.Provider>;
};

export function useBrand(): BrandPack {
  const brand = useContext(BrandContext);
  if (!brand) {
    throw new Error('useBrand() must be used inside a <BrandProvider>');
  }
  return brand;
}
