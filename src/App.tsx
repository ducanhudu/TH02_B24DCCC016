import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Tab from "./components/trangchu";
import WeatherApp from "./components/bai1";
import StudentList from "./components/bai2/list";
import StudentInfor from "./components/bai2/infor";
import NewsApp from "./components/bai3";
import "./App.css";

export default function App() {
  return (
    <Router>
      <Tab />
      <div className="container">
        <Routes>
          <Route path="/" element={<WeatherApp />} />
          <Route path="/bai1" element={<WeatherApp />} />
          <Route path="/bai2" element={<StudentList />} />
          <Route path="/bai2/:id" element={<StudentInfor />} />
          <Route path="/bai3" element={<NewsApp />} />
        </Routes>
      </div>
    </Router>
  );
}
