import React from 'react';
import Parent from '../components/Parent';
import Child from '../components/Child';
import GrandChild from '../components/GrandChild';

const Home = () => {
  return (
    <div>
      <h1 style={{textAlign:'center'}}>Home page</h1>
       <Parent/>
       <Child/>
       <GrandChild/>

    </div>
  );
}

export default Home;
