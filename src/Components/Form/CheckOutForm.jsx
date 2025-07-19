import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import './CheckOutForm.css'
import { useState } from "react";


const CheckOutForm = ({goldPrice}) => {
  const stripe = useStripe();
  const elements = useElements();
  const [cardError, setCardError] = useState(null)
  const [processing, setProcessing] = useState(false)
//   const [clientSecret, setClientSecret] = useState('')
//   useEffect(() => {
//     const getClientSecret = async () => {
//         axios.post('create-payment', {
//             price: goldPrice
//         })
//     }
//     getClientSecret()
//   }, [axios, goldPrice])


  const handleSubmit = async (event) => {
    setProcessing(true)
    // Block native form submission.
    event.preventDefault();

    if (!stripe || !elements) {
      // Stripe.js has not loaded yet. Make sure to disable
      // form submission until Stripe.js has loaded.
      return;
    }

    // Get a reference to a mounted CardElement. Elements knows how
    // to find your CardElement because there can only ever be one of
    // each type of element.
    const card = elements.getElement(CardElement);

    if (card == null) {
      return;
    }

    // Use your card Element with other Stripe.js APIs
    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    if (error) {
      console.log("[error]", error);
      setCardError(error.message)
      setProcessing(false)
      return
    } else {
      console.log("[PaymentMethod]", paymentMethod);
    }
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
      {
        cardError &&<p className="text-red-500 py-2">{cardError}</p>
      }
      <button
        type="submit"
        disabled={!stripe || processing}
        className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-full font-semibold transition mt-1"
      >
        {`Pay Now ${goldPrice}$`}
      </button>
    </form>
  );
};

export default CheckOutForm;
