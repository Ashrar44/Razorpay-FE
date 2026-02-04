import axios from "axios";

// CHANGE to your PC IP
const BASE_URL = "http://192.168.1.16:8080";

export const loginApi = (usernameOrEmail: string, password: string) => {
  return axios.post(
    `${BASE_URL}/auth/login`,
    {
      username_or_email: usernameOrEmail,
      password,
    },
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
};

export const registerApi = (username: string, email: string, phone: string, password: string) => {
  return axios.post(`${BASE_URL}/auth/signup`, {
    name: username,
    email,
    phone,
    password,
  });
};
export const getPlans = () => {
  return axios.get(`${BASE_URL}/plans/details`);
};

export const createRazorpayOrder = (user_id: string, plan_id: string) => {
  return axios.post(`${BASE_URL}/orders/create`, {
    user_id,
    plan_id,
  });
};

export const verifyPayment = (paymentData: {
  user_id: string;
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}) => {
  return axios.post(`${BASE_URL}/payments/verify`, paymentData);
};

