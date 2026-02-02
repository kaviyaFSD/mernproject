import React from "react";
// import Signup from "./signup";

// function App() {
//   return (
//     <div>
//       {/* <Signup /> */}
//       <Signup />
//     </div>
//   );
// }

// export default App;

// import React, { useState } from "react";
// import Signup from "./pages/Signup";
// import Login from "./pages/Login";

// function App() {
//   const [showLogin, setShowLogin] = useState(false);

//   return (
//     <>
//       {showLogin ? <Login /> : <Signup />}

//       <div className="fixed bottom-5 right-5">
//         <button
//           onClick={() => setShowLogin(!showLogin)}
//           className="bg-black text-white px-4 py-2 rounded-lg"
//         >
//           {showLogin ? "Go to Signup" : "Go to Login"}
//         </button>
//       </div>
//     </>
//   );
// }

// export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* HOME ROUTE */}
        <Route path="/" element={<Login />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;

