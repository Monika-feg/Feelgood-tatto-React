import { HashRouter as Router, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./components/Home";
import Nevbar from "./components/Nevbar";
import Gallery from "./components/Gallery";
import Categories from "./components/Categories";
import Footer from "./components/Footer";
import Login from "./components/Login";
import MyBookings from "./components/MyBookings";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <>
      <Router>
        <div>
          <Nevbar />
          <div>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="gallery" element={<Gallery />} />
              <Route path="categories" element={<Categories />} />
              <Route
                path="mybookings"
                element={
                  <PrivateRoute>
                    <MyBookings />
                  </PrivateRoute>
                }
              />
              <Route path="login" element={<Login />} />

              <Route />
            </Routes>
          </div>

          <Footer />
        </div>
      </Router>
    </>
  );
}

export default App;
