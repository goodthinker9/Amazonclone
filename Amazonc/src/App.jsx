import Routing from './Router'
import { useEffect } from 'react'
import { DataContext } from './Components/DataProvider/DataProvider';
import { Types } from './utility/action.type';
import { auth } from './utility/firebase';
import { useContext } from 'react';
function App() {
  const [{user}, dispatch] = useContext(DataContext);
  useEffect(() => {
    auth.onAuthStateChanged((authUser) => {
      if(authUser){
        dispatch({
          type:Types.SET_USER,
          user:authUser
        })
      }else{
        dispatch({
          type:Types.SET_USER,
          user:null
        })
      }
    });
  }, []);
  return <Routing />
}

export default App
// --- a/file:///c%3A/Users/guestNew/amazon-update/Amazonclone/Amazonc/src/Router.jsx
