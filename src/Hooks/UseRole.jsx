import { useState, useEffect } from "react";
import axios from "axios";
import useAuth from "./useAuth";

const useRole = () => {
  const { user } = useAuth();
  const [role, setRole] = useState(null);
  const [isRoleLoading, setIsRoleLoading] = useState(true);

  useEffect(() => {
    if (user?.email) {
      axios
        .get(`https://byte-forum-server.vercel.app/users/role/${user?.email}`)
        .then((response) => {
          setRole(response.data?.role  || []);
          console.log("User Role:", response.data);
          setIsRoleLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching user role:", error);
          setRole(null);
        });
    }
  }, [user?.email]);
  return [role, isRoleLoading];
};

export default useRole;
