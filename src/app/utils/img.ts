declare global { interface Window { __TVMI_PREVIEW?: boolean; __TVMI_ASSETS?: Record<string,string>; } }
export const img = (path: string) => window.__TVMI_ASSETS?.[path.replace(/^\//, '')] ?? import.meta.env.BASE_URL + path.replace(/^\//, '');
