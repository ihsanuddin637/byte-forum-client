import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useEffect, useState } from "react";
import axios from "axios";
import "./CheckOutForm.css";
import useAuth from "../../Hooks/useAuth";

const CheckOutForm = ({ goldPrice }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { user } = useAuth();
  const [cardError, setCardError] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [clientSecret, setClientSecret] = useState(""); // ✅ added
  const [success, setSuccess] = useState(""); // ✅ added

  useEffect(() => {
    const getClientSecret = async () => {
      try {
        const { data } = await axios.post(
          "https://byte-forum-server.vercel.app/create-payment",
          {
            price: goldPrice,
          }
        );
        setClientSecret(data.clientSecret); // ✅ store client_secret from backend
      } catch (err) {
        console.error("Error getting client secret:", err);
      }
    };
    getClientSecret(); // 🔄 changed to trigger on price change
  }, [goldPrice]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setCardError(null);
    setSuccess(""); // ✅ clear previous success message
    setProcessing(true);

    if (!stripe || !elements) {
      return;
    }

    const card = elements.getElement(CardElement);
    if (!card) return;

    try {
      const { error } = await stripe.createPaymentMethod({
        type: "card",
        card,
      });

      if (error) {
        setCardError(error.message);
        setProcessing(false);
        return;
      }

      const { paymentIntent, error: confirmError } =
        await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card,
            billing_details: {
              name: user?.displayName,
              email: user?.email,
            },
          },
        });

      if (confirmError) {
        setCardError(confirmError.message);
      } else if (paymentIntent.status === "succeeded") {
        setSuccess("Payment successful! 🎉"); // ✅ show success message
        console.log("PaymentIntent:", paymentIntent);
        const membership = "Gold";
        fetch(`https://byte-forum-server.vercel.app/update/membership/${user?.email}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ membership }), // send as { role: "Admin" }
        })
          .then((response) => response.json())
          .then((data) => {
            console.log(data);
            if (data.modifiedCount > 0) {
              console.log("User promoted to Admin successfully!");
            }
          })
          .catch((error) => {
            console.error("Failed to make admin:", error);
          });
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      setCardError("Payment failed. Please try again.");
    }

    setProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <CardElement
        options={{
          style: {
            base: {
              fontSize: "16px",
              color: "#424770",
              "::placeholder": {
                color: "#aab7c4",
              },
            },
            invalid: {
              color: "#9e2146",
            },
          },
        }}
      />
      {/* ✅ Show error or success */}
      {cardError && <p className="text-red-500 py-2">{cardError}</p>}
      {success && <p className="text-green-600 py-2">{success}</p>}

      <button
        type="submit"
        disabled={!stripe || !clientSecret || processing} // ✅ block until ready
        className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-full font-semibold transition mt-1"
      >
        {processing ? "Processing..." : `Pay $${goldPrice}`}
      </button>
    </form>
  );
};

export default CheckOutForm;
