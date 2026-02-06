import React,{ useState,useContext}from 'react'
import classes from './SignUp.module.css'
import { Link,useNavigate,useLocation } from 'react-router-dom'
import {auth} from '../../utility/firebase'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { DataContext } from '../../Components/DataProvider/DataProvider';
import ClipLoader from "react-spinners/ClipLoader";
import { Types } from '../../utility/action.type';
function Auth() {

    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const [error,setError]=useState(null);
    const [Loading,setLoading]=useState({
        signIn:false,
        signUp:false
    });
    

    const [{user}, dispatch] = useContext(DataContext);
    const navigate=useNavigate();
    const navStateData=useLocation()
    console.log(navStateData)
   const authHandler = async (e)=>{
    e.preventDefault();
    
      if(e.target.name === 'signin'){
        setLoading({...Loading,signIn:true});
        signInWithEmailAndPassword(auth,email,password)
        .then((userInfo)=>{
            //signed in
            const user=userInfo.user;
            console.log(user)
            dispatch({
                type: Types.SET_USER,
                user:userInfo.user
            });
            setLoading({...Loading,signIn:false});
                navigate(navStateData?.state?.redirect || '/');
        })
        .catch((error)=>{
            setError(error.message);
            setLoading({...Loading,signIn:false});
        });
}else{
    setLoading({...Loading,signUp:true});
    createUserWithEmailAndPassword(auth,email,password)
    .then((userInfo)=>{
        //signed in
        const user=userInfo.user;
        dispatch({
            type: Types.SET_USER,
            user:userInfo.user
        });
        setLoading({...Loading,signUp:false});
        navigate(navStateData?.state?.redirect ||'/');
        console.log(user);
    })
    .catch((error)=>{
        setError(error.message);
        setLoading({...Loading,signUp:false});
    });
}
}
  return (
    <section className={classes.login}>
        <Link to="/">
         <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/960px-Amazon_logo.svg.png" alt="" />
        </Link>
        

        <div className={classes.login__container}>
            <h1>sign in</h1>
            {navStateData?.state?.msg &&(
                <small style={{
                    padding:"5px",
                    textAlign:'center',
                    color:"red",
                    fontWeight:"bold"
                }}
                >{navStateData?.state?.msg}</small>
            )

            }
            <form action="">

                <div>
                    <label htmlFor="email">Email</label>
                    <input value={email} onChange={(e)=>setEmail(e.target.value)} type="text" name="email" id="email" />
                </div>
                <div>
                    <label htmlFor="password">Password</label>
                    <input value={password} onChange={(e)=>setPassword(e.target.value)} type="password" name="password" id="password" />
                </div>
                <button type="submit" onClick={authHandler} name='signin'>
                    {Loading.signIn ? <ClipLoader size={15} color="black" /> : "Sign In"}
                </button>
                <p>By signing-in you agree to Amazon's Conditions of Use & Sale. Please see our Privacy Notice, our Cookies Notice and our Interest-Based Ads Notice.</p>
                <Link to='/signup'>
                <button type='submit' onClick={authHandler} name='signup'>
                    {Loading.signUp ? <ClipLoader size={15} color="black" /> : "Create your Amazon Account"}
                </button>
                </Link>
            </form>
            {error && <p className={classes.error}>{error}</p>}
        </div>
    </section>
   
  )
}

export default Auth