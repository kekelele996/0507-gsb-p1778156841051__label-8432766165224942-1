import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout, Home, GoodThings, DeclutterGuide } from '@minimalist/shared';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/good-things" element={<GoodThings />} />
          <Route path="/declutter" element={<DeclutterGuide />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App
