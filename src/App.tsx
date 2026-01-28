import { BrowserRouter, Route, Routes } from "react-router-dom";
import Index from "./Pages/Index";
import Test from "./Pages/Test";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/practice/:topicName" element={<Test />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
