import './App.css';
import Sidebar from './Components/Sidebar/Sidebar'
import Headr from './Components/Headr/Headr'
import { useRoutes } from 'react-router-dom';
import routes from './routes'

function App() {
  const router = useRoutes(routes)
  return (
    <>
      <Sidebar/>

      <div className='main'>
      <Headr/>
      {router}
      </div>
    </>

  );


}

export default App;
