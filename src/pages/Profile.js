// src/pages/Profile.js
import { useSelector } from "react-redux";

const Profile = () => {
  const user = useSelector((state) => state.auth.user);

  return (
    <div>
      <h2>User Profile</h2>
      <p>Email: {user?.email || "No email found"}</p>
    </div>
  );
};

export default Profile;