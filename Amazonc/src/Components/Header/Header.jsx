import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CiSearch } from "react-icons/ci";
import { BiCart } from "react-icons/bi";
import { SlLocationPin } from "react-icons/sl";
import classes from './Heade.module.css'
import LowerHeader from './LowerHeader'
import { DataContext } from '../DataProvider/DataProvider';
import { auth } from '../../utility/firebase';

function Header() {
  const [{ user, basket }, dispatch] = useContext(DataContext);
  const totalItem = basket?.reduce((amount, item) => amount + item.amount, 0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className={`${classes.fixed}${scrolled ? ' ' + classes.scrolled : ''}`}>
      <section className={classes.header__container}>
        <div className={classes.logo__container}>
          <Link to="/">
            <img src="https://pngimg.com/uploads/amazon/amazon_PNG11.png" alt="Amazon" />
          </Link>
          <div className={classes.delivery}>
            <span><SlLocationPin /></span>
            <div>
              <p>Delivered to</p>
              <span>Ethiopia</span>
            </div>
          </div>
        </div>

        <div className={classes.search}>
          <select name="" id="">
            <option value="">All</option>
          </select>
          <input type="text" name="" id="" placeholder="Search products" />
          <CiSearch size={25} />
        </div>

        <div>
          <div className={classes.order__container}>
            <Link to="" className={classes.language}>
              <img src="https://www.shutterstock.com/shutterstock/photos/2477519645/display_1500/stock-vector-american-flag-usa-design-united-states-flag-rendered-usa-flag-the-usa-national-flag-2477519645.jpg" alt="" />
              <select name="" id="">
                <option value="">EN</option>
              </select>
            </Link>

            <Link to={!user && "/auth"}>
              <div>
                {user ? (
                  <>
                    <p>Hello, {user?.email.split('@')[0]}</p>
                    <span onClick={() => auth.signOut()}>Sign out</span>
                  </>
                ) : (
                  <>
                    <p>Hello, Sign in</p>
                    <span>Account &amp; Lists</span>
                  </>
                )}
              </div>
            </Link>

            <Link to="/orders">
              <p>Return</p>
              <span>&amp; Orders</span>
            </Link>

            <Link to="/cart" className={classes.cart}>
              <BiCart size={35} />
              <span className={totalItem > 0 ? classes.cartBadgePulse : ''}>
                {totalItem}
              </span>
            </Link>
          </div>
        </div>
      </section>
      <LowerHeader />
    </section>
  );
}

export default Header;
