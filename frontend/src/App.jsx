// import React from "react";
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

import React, { useState } from "react";
import Signup from "./signup";
import Login from "./Login";

function App() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      {showLogin ? <Login /> : <Signup />}

      <div className="fixed bottom-5 right-5">
        <button
          onClick={() => setShowLogin(!showLogin)}
          className="bg-black text-white px-4 py-2 rounded-lg"
        >
          {showLogin ? "Go to Signup" : "Go to Login"}
        </button>
      </div>
    </>
  );
}

export default App;
