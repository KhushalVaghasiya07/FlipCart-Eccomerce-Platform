import axios from "axios";

const API = "https://flipcart-backend-0k5d.onrender.com/api/orders";


// CREATE ORDER
export const createOrder = (
  items,
  total,
  guestId = null,
  userId = null
) => {
  return async () => {
    try {
      const response = await axios.post(API, {
        items,
        total,
        guestId,
        userId,
        status: "processing",
      });

      return {
        success: true,
        orderId: response.data._id,
      };
    } catch (error) {
      console.error(error);

      return {
        success: false,
        error,
      };
    }
  };
};


// FETCH GUEST ORDERS
export const fetchGuestOrders = (guestId) => {
  return async () => {
    try {
      const response = await axios.get(
        `${API}/guest/${guestId}`
      );

      return response.data;
    } catch (error) {
      console.error(error);

      return [];
    }
  };
};


// FETCH USER ORDERS
export const fetchUserOrders = (userId) => {
  return async () => {
    try {
      const response = await axios.get(
        `${API}/user/${userId}`
      );

      return response.data;
    } catch (error) {
      console.error(error);

      return [];
    }
  };
};