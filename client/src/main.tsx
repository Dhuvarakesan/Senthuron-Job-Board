// import { createRoot } from 'react-dom/client';
// import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
// import App from './App.tsx';
// import './index.css';

// createRoot(document.getElementById("root")!).render(
//   <Router>
//     <Routes>
//       <Route path="/" element={<App />} />
//     </Routes>
//   </Router>
// );
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById("root")!).render(
  <App />
);