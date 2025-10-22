// Shared TypeScript types for PulseGrid

export interface TableRow {
  id: string;
  [key: string]: any;
}

export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'number' | 'email' | 'select' | 'checkbox';
  required?: boolean;
  options?: string[];
  defaultValue?: any;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'viewer';
}

