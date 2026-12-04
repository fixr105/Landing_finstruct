/// <reference types="vite/client" />
declare module '*.js';
interface Window {
  __fsTrack?: {
    event: (type: string, data?: unknown) => void;
    submit: (lead: Record<string, string>, meeting: unknown, interest: unknown) => Promise<unknown>;
  };
}
