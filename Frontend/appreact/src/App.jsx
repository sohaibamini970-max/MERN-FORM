import { BrowserRouter as Router,Route,Routes} from 'react-router-dom';
import Addinfo from './Components/Addinfo.jsx';
import Home from './Components/Home.jsx';
import Viewinfo from './Components/Viewinfo.jsx';
import Updateinfo from './Components/Updateinfo.jsx';

function App(){
  return(
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/addinfo" element={<Addinfo />}/>
          <Route path="/viewinfo/:id" element={<Viewinfo/>}/>
          <Route path="/updateinfo/:id" element={<Updateinfo/>}/>
        </Routes>
      </Router>

    </>
  );
}
export default App;