import React, { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { payment } from "../../api/stripe";
import useProjectStore from "../../store/Project-store";
import CheckoutForm from "../../components/CheckoutForm";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PK);

const Payment = () => {
  const token = useProjectStore((s) => s.token);
  const [clientSecret, setClientSecret] = useState("");

  useEffect(() => {
    if (!token) return;

    payment(token)
      .then((res) => {
        console.log("Stripe :", res.data);
        setClientSecret(res.data.clientSecret);
      })
      .catch((err) => {
        console.log("Stripe Error :", err);
      });
  }, [token]);

  const appearance = {
    theme: "stripe",
  };

  const loader = "auto";

  return (
    <div className="p-10">
      {!clientSecret && <h2>Loading payment...</h2>}

      {clientSecret && (
        <Elements
          options={{ clientSecret, appearance, loader }}
          stripe={stripePromise}
        >
          <CheckoutForm />
        </Elements>
      )}
    </div>
  );
};

export default Payment;