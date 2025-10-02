import { BrowserRouter as Router,Route,Routes} from 'react-router-dom';
import Addinfo from './Components/Addinfo.jsx';
import Home from './Components/Home.jsx';
import Viewinfo from './Components/Viewinfo.jsx';
import Updateinfo from './Components/Updateinfo.jsx';
import ProtectedRoute from "./Components/ProtectedRoute.jsx";
import Login from "./Components/Login.jsx";

function App(){
  return(
    <>
      <Router>
        <Routes>
          <Route path="/" element={<ProtectedRoute> <Home /> </ProtectedRoute> } />
          <Route path="/addinfo" element={<ProtectedRoute> <Addinfo /> </ProtectedRoute> }/>
          <Route path="/viewinfo/:id" element={<ProtectedRoute> <Viewinfo /> </ProtectedRoute> }/>
          <Route path="/updateinfo/:id" element={<ProtectedRoute> <Updateinfo /> </ProtectedRoute> }/>
          <Route path="/login" element={<Login/>} />
        </Routes>
      </Router>

    </>
  );
}
export default App;