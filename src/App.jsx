import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import JobCardPreview from './view/preview/JobCardPreview';
import JobDetailsFullViewPreview from './view/preview/JobDetailsFullViewPreview';

function App() {
  return (
    <Router>
      <div className="complete-screen">
        <Routes>

          <Route path="" element={<JobCardPreview />} />

          <Route path="/jobs" element={<JobCardPreview />} />

          <Route path="/jobDetail" element={<JobDetailsFullViewPreview />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
