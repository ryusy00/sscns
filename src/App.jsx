import { Route, Routes, useLocation } from 'react-router-dom';
import CustomCursor from './components/CustomCursor';
import Layout from './components/Layout';
import { ROUTES } from './routes';

export default function App() {
  const { pathname } = useLocation();

  return (
    <>
      <CustomCursor />
      <Routes>
        {ROUTES.map(({ path, Page, ...layout }) => (
          <Route
            key={path}
            path={path}
            element={
              <Layout key={pathname} {...layout}>
                <Page />
              </Layout>
            }
          />
        ))}
      </Routes>
    </>
  );
}
