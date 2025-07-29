import React, { useEffect, useState } from "react";
import { FaCheckCircle, FaCrown, FaRocket } from "react-icons/fa";
import { Elements } from "@stripe/react-stripe-js";
import CheckOutForm from "../../Components/Form/CheckOutForm";
import { loadStripe } from "@stripe/stripe-js";
import useAuth from "../../Hooks/useAuth";
import useAxiosSecure from "../../Hooks/useAxiosSecure";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PK_KEY);
const Membership = () => {
  const { user } = useAuth();
  const [userData, setUserData] = useState([]);
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    // if (user?.email) {
    axiosSecure
      .get(`users/${user?.email}`)
      .then((response) => {
        setUserData(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setUserData([]);
      });
    // }
  }, [user?.email, axiosSecure]);

  const { membership } = userData;
  const goldPrice = 9.99; // You can also make this dynamic
  return (
    <div className="bg-gradient-to-br from-blue-50 to-yellow-200 min-h-screen flex items-center justify-center">
      {membership === "Gold" ? (
        <div className="w-96 bg-white shadow-xl p-4">
          <div className="card-body">
            <h2 className="card-title text-yellow-700 text-2xl font-bold">
              🎉 You're a Gold Member!
            </h2>

            <ul className="text-gray-800 space-y-1 pt-2">
              <li>✅ Post unlimited content (more than 5 posts)</li>
              <li>✅ Access exclusive threads</li>
              <li>✅ Gold member badge activated</li>
            </ul>

            <div className="card-actions justify-end mt-4">
              <button className="btn bg-yellow-500 hover:bg-yellow-600 text-white font-semibold border-none">
                Gold Membership Active
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="bg-white shadow-xl rounded-2xl p-8 max-w-md w-full text-center space-y-6">
            <FaCrown className="text-yellow-500 text-5xl mx-auto" />
            <h2 className="text-2xl font-bold text-gray-800">
              Membership Status
            </h2>

            <p className="text-gray-600 text-lg">
              🥉 You are currently a{" "}
              <span className="font-semibold text-yellow-600">Bronze</span>{" "}
              {membership}
            </p>

            <div className="bg-yellow-50 border border-yellow-300 p-4 rounded-lg text-left">
              <h3 className="font-semibold text-yellow-700 mb-2">
                Gold Membership Includes:
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500" /> Receive a{" "}
                  <strong>Gold Member Badge</strong>
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500" /> Post{" "}
                  <strong>more than 5 posts</strong> per day
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500" /> Access to{" "}
                  <strong>exclusive threads</strong>
                </li>
              </ul>
            </div>

            <div className="text-xl font-semibold text-gray-700">
              💳 Pay <span className="text-yellow-600">${goldPrice}</span> to
              become a Gold Member
            </div>
            <Elements stripe={stripePromise}>
              <CheckOutForm goldPrice={goldPrice} />
            </Elements>
          </div>
        </div>
      )}
    </div>
  );
};

export default Membership;
