import React,{ useState,useContext}from 'react'
import classes from './SignUp.module.css'
import { Link } from 'react-router-dom'
import {auth} from '../../utility/firebase'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { DataContext } from '../../Components/DataProvider/DataProvider';
function Auth() {

    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const [error,setError]=useState(null);

    const [{user}, dispatch] = useContext(DataContext);
const authHandler = async (e)=>{
    e.preventDefault();
      if(e.target.name === 'signin'){
        signInWithEmailAndPassword(auth,email,password)
        .then((userInfo)=>{
            //signed in
            const user=userInfo.user;
            console.log(user)
            dispatch({
                type: Types.SET_USER,
                user:userInfo.user
            });
        })
        .catch((error)=>{
            setError(error.message);
        });
}else{
    createUserWithEmailAndPassword(auth,email,password)
    .then((userInfo)=>{
        //signed in
        const user=userInfo.user;
        dispatch({
            type: Types.SET_USER,
            user:userInfo.user
        });
        console.log(user);
    })
    .catch((error)=>{
        setError(error.message);
    });
}
}
  return (
    <section className={classes.login}>
        <Link>
         <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/960px-Amazon_logo.svg.png" alt="" />
        </Link>
        

        <div className={classes.login__container}>
            <h1>sign in</h1>
            <form action="">

                <div>
                    <label htmlFor="email">Email</label>
                    <input value={email} onChange={(e)=>setEmail(e.target.value)} type="text" name="email" id="email" />
                </div>
                <div>
                    <label htmlFor="password">Password</label>
                    <input value={password} onChange={(e)=>setPassword(e.target.value)} type="password" name="password" id="password" />
                </div>
                <button type="submit" onClick={authHandler} name='signin'>Sign In</button>
                <p>By signing-in you agree to Amazon's Conditions of Use & Sale. Please see our Privacy Notice, our Cookies Notice and our Interest-Based Ads Notice.</p>
                <Link to='/signup'>
                <button type='submit' onClick={authHandler} name='signup'>Create your Amazon Account</button>
                </Link>
            </form>
        </div>
    </section>
   
  )
}

export default Auth