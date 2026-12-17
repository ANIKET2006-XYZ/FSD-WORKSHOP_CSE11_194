import ApiTester from "./component/apiTester";
import Signup from "./component/signup";
import User from "./component/user";

function App() {
  const path = window.location.pathname;

  // User Dashboard
  if (path === "/users") {
    return <User />;
  }

  // Signup page
  if (path === "/signup") {
    return <Signup />;
  }

  // API Tester
  return <ApiTester />;
}

export default App;