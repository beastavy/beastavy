import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Journey } from './pages/Journey';
import { Ritual } from './pages/Ritual';
import { Detail } from './pages/Detail';
import { Game } from './pages/Game';
import { Mastery } from './pages/Mastery';
import { ExamIntro } from './pages/ExamIntro';
import { ExamQuestion } from './pages/ExamQuestion';
import { ExamResults } from './pages/ExamResults';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Journey />} />
        <Route path="/ritual" element={<Ritual />} />
        <Route path="/detail" element={<Detail />} />
        <Route path="/game" element={<Game />} />
        <Route path="/mastery" element={<Mastery />} />
        <Route path="/exam-intro" element={<ExamIntro />} />
        <Route path="/exam-question" element={<ExamQuestion />} />
        <Route path="/exam-results" element={<ExamResults />} />
        <Route path="*" element={<div className="p-8 text-center">Page Not Found</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
