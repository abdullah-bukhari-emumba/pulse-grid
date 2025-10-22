// Shared configuration for PulseGrid

export const FEATURE_FLAGS = {
  enableVirtualTable: true,
  enableCompoundForm: true,
  enableAdvancedFiltering: false,
  enableExport: true,
  maxRowsPerPage: 50,
} as const;

export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000',
  timeout: 30000,
} as const;

export const APP_CONFIG = {
  appName: 'PulseGrid',
  version: '1.0.0',
} as const;

