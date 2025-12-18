import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import CourtDashboard from "./components/CourtDashBoard/CourtDashBoard";
const App = () => {
  return (
    <Routes>
      <Route path="/" element={<CourtDashboard />} />
    </Routes>
  );
};

export default App;
