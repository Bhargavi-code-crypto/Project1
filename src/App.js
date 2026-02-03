import './App.css';
import UserComponent from './UserComponent';
import UserTable from './UserDetTable';
import CommentsTable from './CommentsComp'; 
import DataComp from './DataComp';
import FinalTabComp from './FinalTabComp'
function App() {
  return (
    <div>
      <UserComponent/>
      {/* <UserTable/>
      <CommentsTable/>
      <DataComp/> */}
      <FinalTabComp/>
    </div>
  );
}

export default App;
