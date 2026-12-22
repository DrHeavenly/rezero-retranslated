/* The interface's few line icons, drawn on one 24-unit grid. */
const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export const SearchIcon = () => <svg {...base}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>;
export const BackIcon = () => <svg {...base}><path d="m14.5 6-6 6 6 6" /></svg>;
export const CloseIcon = () => <svg {...base}><path d="m6.5 6.5 11 11m0-11-11 11" /></svg>;
export const CheckIcon = () => <svg {...base} strokeWidth={2.2}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>;
