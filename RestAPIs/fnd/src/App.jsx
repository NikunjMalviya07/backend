
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CreatePost from "./pages/CreatePost";
import ViewPost from "./pages/ViewPost";
import EditPost from "./pages/EditPost";

function App() {
  return (
    <>
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/new" element={<CreatePost/>}/>
          <Route path="/posts/:id" element={<ViewPost/>}/>
          <Route path="/edit/:id" element={<EditPost/>}/>
        </Routes>
      </main>
    </>
  );
}

export default App;
