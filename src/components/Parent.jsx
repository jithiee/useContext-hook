import React from 'react';
import { UserContext } from '../context/UserContext';
import { useContext } from 'react';

const Parent = () => {

    const {setUser} = useContext(UserContext)
  return (
    <div>
        <h1>Parent component</h1>
         <button onClick={()=> setUser('jithin')} >Change username </button>
        <hr />
      
    </div>
  );
}

export default Parent;
