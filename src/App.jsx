import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Home from "./pages/Home";
import CollectionDetails from "./pages/CollectionDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/home" element={<Home />} />
        <Route path="/collection/:id" element={<CollectionDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
