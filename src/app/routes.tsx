import { createBrowserRouter, createHashRouter, Navigate } from 'react-router-dom';
import { Root } from './Root';
import { Home } from './pages/Home';
import { AppPage } from './pages/AppPage';
import { About } from './pages/About';
import { Support } from './pages/Support';
import { Contact } from './pages/Contact';
import { LegalPage } from './pages/LegalPage';
import { privacy, terms, privacyTitle, termsTitle } from './content/legal';
const preview = window.__TVMI_PREVIEW === true;
const createRouter = preview ? createHashRouter : createBrowserRouter;
export const router = createRouter([{ element:<Root />, children:[
  {index:true,element:<Home />}, {path:'app',element:<AppPage />}, {path:'about',element:<About />},
  {path:'support',element:<Support />}, {path:'contact',element:<Contact />}, {path:'feedback',element:<Navigate to="/contact" replace />},
  {path:'privacy',element:<LegalPage title={privacyTitle} blocks={privacy} />}, {path:'terms',element:<LegalPage title={termsTitle} blocks={terms} />},
  {path:'*',element:<LegalPage title="Page unavailable" blocks={[]} />},
] }], {basename: preview ? '/' : import.meta.env.BASE_URL});
