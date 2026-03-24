
const Stripe = require('stripe');   // ✅ ต้องมีบรรทัดนี้
const prisma = require("../config/prisma");

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2023-10-16',
});

exports.payment = async (req, res) => {
  try {
     // ✅ ต้องมีบรรทัดนี้ก่อนใช้ cart
    const cart = await prisma.cart.findFirst({
      where: {
        orderedById: req.user.id
      },
      include: {
        products: true
      }
    });
    if (!cart) {
  return res.status(400).json({ message: "Cart not found" });
}

    const amountTHB = cart.cartTotal * 100;

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountTHB,
      currency: "thb",
      automatic_payment_methods: {
        enabled: true,
      },
    });

    res.send({
      clientSecret: paymentIntent.client_secret,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};

