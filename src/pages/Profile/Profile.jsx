import {
  User,
  Mail,
  Phone,
  ShoppingBag,
  Heart,
  ShoppingCart,
  LogOut,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import "./Profile.css";


const Profile = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));


  if (!user) {
    return <h2 className="login-message">Please Login First</h2>;
  }


  const username = user.username || "User";


  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
    window.location.reload();
  };


  return (
    <div className="profile">

      {/* Profile Header */}

      <div className="profile-hero">

        <div className="avatar">
          {username.charAt(0).toUpperCase()}
        </div>


        <h1>{username}</h1>

        <p>
          Welcome back to Saree Elegance
        </p>

      </div>



      {/* Account Details */}

      <div className="profile-card">

        <h2>
          <User size={22}/>
          Account Details
        </h2>


        <div className="info-row">

          <span>
            <User size={18}/>
            Full Name
          </span>

          <strong>
            {username}
          </strong>

        </div>



        <div className="info-row">

          <span>
            <Mail size={18}/>
            Email
          </span>

          <strong>
            {user.email}
          </strong>

        </div>



        <div className="info-row">

          <span>
            <Phone size={18}/>
            Phone
          </span>

          <strong>
            {user.phone}
          </strong>

        </div>


      </div>



      {/* Quick Actions */}

      <div className="profile-links">


        <Link to="/orders" className="profile-box">

          <ShoppingBag size={30}/>

          <h3>
            Orders
          </h3>

        </Link>



        <Link to="/wishlist" className="profile-box">

          <Heart size={30}/>

          <h3>
            Wishlist
          </h3>

        </Link>




        <Link to="/cart" className="profile-box">

          <ShoppingCart size={30}/>

          <h3>
            Cart
          </h3>

        </Link>


      </div>



      {/* Logout Button */}

      <div className="profile-logout">

        <button onClick={handleLogout}>

          <LogOut size={18}/>

          Logout

        </button>

      </div>


    </div>
  );
};


export default Profile;