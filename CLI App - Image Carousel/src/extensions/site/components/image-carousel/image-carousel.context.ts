import { createContext } from 'react';

/**
 * `component.preview.tsx` (the editor entry) provides `isEditor: true`; the live site
 * entry (`component.tsx`) does not provide anything. Used to show setup hints to the
 * site owner in the editor only, never to visitors.
 */
export const EditorContext = createContext<{ isEditor: boolean }>({ isEditor: false });
