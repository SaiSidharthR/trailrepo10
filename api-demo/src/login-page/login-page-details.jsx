import react, { useEffect, useState } from "react";
import { useParams } from "react-router";
import axios from "axios";
import Loader from "../fetch-api/loading";
const LoginPageDetails = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [userDetails, setUserDetails] = useState(null);
  const fetchUserDetails = async () => {
    try {
      setLoading(true);

      const getUserDetails = await axios.get(
        `http://localhost:29000/getUserFullDetails/${id}`,
      );
      console.log("Get User details:", getUserDetails);
      setUserDetails([getUserDetails.data.data]);
    } catch (e) {
      console.log("Error", e);
    }
    setLoading(false);
  };
  useEffect(() => {
    fetchUserDetails();
  }, []);

  return (
    <div>
      <h1>Hello world{id}</h1>

      {loading === true ? (
        <Loader />
      ) : (
        <div>
          {userDetails?.map((item, index) => {
            return (
              <div>
                <h1>{item?.name}</h1>
                <h3>{item?.email}</h3>
                <h4>{item?.age}</h4>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
export default LoginPageDetails;
