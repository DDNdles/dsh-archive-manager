declare module '@deepseek-ai/dsh-client-ui-primitives' {
  import type { ButtonHTMLAttributes, ComponentType, InputHTMLAttributes, ReactNode } from 'react';

  interface IconProps { size?: number; 'aria-hidden'?: boolean }
  export const IconArchiveOutlineRegular: ComponentType<IconProps>;
  export const IconFolderCloseRegular: ComponentType<IconProps>;
  export const IconSearchOutlineRegular: ComponentType<IconProps>;

  export const Button: ComponentType<ButtonHTMLAttributes<HTMLButtonElement> & {
    size?: 'sm' | 'md';
    variant?: 'primary' | 'outline' | 'ghost';
  }>;
  export const Input: ComponentType<InputHTMLAttributes<HTMLInputElement> & { icon?: ReactNode }>;
  export const Tag: ComponentType<{ tone?: 'quiet'; children: ReactNode }>;
  export function SegmentedControl<T extends string>(props: {
    id: string;
    value: T;
    options: readonly { value: T; label: string }[];
    onChange: (value: T) => void;
    label: string;
  }): ReactNode;
}
