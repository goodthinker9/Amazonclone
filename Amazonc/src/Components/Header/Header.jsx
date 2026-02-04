import React,{useContext} from 'react'
import {Link} from 'react-router-dom'
import { CiSearch } from "react-icons/ci";
import { BiCart } from "react-icons/bi";
import { SlLocationPin } from "react-icons/sl";
import classes from './Heade.module.css'
import LowerHeader from './LowerHeader'
import { DataContext } from '../DataProvider/DataProvider';
import {auth} from '../../utility/firebase';
function Header() {
  const [{ user,basket}, dispatch] = useContext(DataContext);
  const totalItem=basket?.reduce((amount,item)=>amount+item.amount,0);
  return (
    
    <section className={classes.fixed}>
        <section className={classes.header__container}>
            <div className={classes.logo__container}>
              <Link to="/">
                <img src="https://pngimg.com/uploads/amazon/amazon_PNG11.png" alt=""/>
            </Link>
            <div className={classes.delivery}>   
               <span><SlLocationPin /></span>
                <div>
                <p>Deliverd to</p>
                <span>Ethiopia</span>
               </div>
            </div>

            </div>
            <div className={classes.search}>
                <select name='' id=''>
                    <option value={""}>all</option>
                </select>
                <input type='text' name='' id='' placeholder='search product'/>
                <CiSearch size={25} />
            </div>
            <div>
                <div className={classes.order__container}>
                  <Link to='' className={classes.language}>
                  <img src="https://www.shutterstock.com/shutterstock/photos/2477519645/display_1500/stock-vector-american-flag-usa-design-united-states-flag-rendered-usa-flag-the-usa-national-flag-2477519645.jpg" alt=""/>
                  <select name='' id=''>
                    <option value="">EN</option>
                  </select>
                  </Link>
              
                 <Link to={ !user && "/auth" }>
                  <div>
                    {user?(
                       <>
                       <p>Hello,{user?.email.split('@')[0]}</p>
                       <span onClick={()=>auth.signOut()}>Signout</span>
                       </>
                    ):(
                      <><p>Hello,Sign in</p>
                       <span>Account & Lists</span>
                      </>
                    )}
                    

                     
                  </div>
                 
                 </Link>
                 <Link to='/orders'>
                    <p>return</p>
                    <span>& orders</span>
                 </Link>
                 <Link to='/cart' className={classes.cart}>
                 <BiCart size={35}/>
                 <span>{totalItem}</span>
                 </Link>
              </div>
            </div>
        </section>
        <LowerHeader/>
    </section>
  )
}

export default Header