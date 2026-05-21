import React from 'react';
import { UserContext } from '../context/UserContext';
import { useContext } from 'react';

const GrandChild = () => {
    console.log(useContext(UserContext));
    
  const {user} = useContext(UserContext)

  return (
    <div>
      <h1>GrandChild Components</h1>
        <p>user : {user} </p>
       <hr />
    </div>
  );
}

export default GrandChild;
