export type Theme =
  | 'light'
  | 'dark'
  | 'forest'
  | 'ocean'
  | 'sand';

export interface ThemeOption {
  id: Theme;
  name: string;
  description: string;
  colors: [string, string, string];
}