import API from "../../../api/axios";

export const ADD_PRODUCT = "ADD_PRODUCT";
export const UPDATE_PRODUCT = "UPDATE_PRODUCT";
export const FETCH_PRODUCTS_BY_CATEGORY = "FETCH_PRODUCTS_BY_CATEGORY";
export const DELETE_PRODUCT = "DELETE_PRODUCT";

export const FETCH_PRODUCTS_REQUEST = "FETCH_PRODUCTS_REQUEST";
export const FETCH_PRODUCTS_SUCCESS = "FETCH_PRODUCTS_SUCCESS";
export const FETCH_PRODUCTS_FAIL = "FETCH_PRODUCTS_FAIL";

export const FETCH_PRODUCT_BY_ID_REQUEST = "FETCH_PRODUCT_BY_ID_REQUEST";
export const FETCH_PRODUCT_BY_ID_SUCCESS = "FETCH_PRODUCT_BY_ID_SUCCESS";
export const FETCH_PRODUCT_BY_ID_FAIL = "FETCH_PRODUCT_BY_ID_FAIL";

export const CLEAR_PRODUCT_DETAIL = "CLEAR_PRODUCT_DETAIL";

export const clearProductDetail = () => ({
  type: CLEAR_PRODUCT_DETAIL,
});


// ADD PRODUCT
export const addNewProduct = (product) => async (dispatch) => {
  try {
    const response = await API.post("/products", product);

    dispatch({
      type: ADD_PRODUCT,
      payload: response.data,
    });

    return { success: true };
  } catch (error) {
    console.error("Add product failed:", error);

    return {
      success: false,
      error: error.response?.data?.message || error.message,
    };
  }
};


// UPDATE PRODUCT
export const updateProductData = (id, updatedData) => async (dispatch) => {
  try {
    const response = await API.put(`/products/${id}`, updatedData);

    dispatch({
      type: UPDATE_PRODUCT,
      payload: response.data,
    });

    return { success: true };
  } catch (error) {
    console.error("Update failed:", error);

    return {
      success: false,
      error: error.response?.data?.message || error.message,
    };
  }
};


// FETCH ALL PRODUCTS
export const fetchAllProducts = () => async (dispatch) => {
  try {
    dispatch({ type: FETCH_PRODUCTS_REQUEST });

    const response = await API.get("/products");

    dispatch({
      type: FETCH_PRODUCTS_SUCCESS,
      payload: response.data,
    });
  } catch (error) {
    dispatch({
      type: FETCH_PRODUCTS_FAIL,
      payload: error.response?.data?.message || error.message,
    });
  }
};


// FETCH PRODUCTS BY CATEGORY
export const fetchProductsByCategory = (category) => async (dispatch) => {
  try {
    dispatch({
      type: FETCH_PRODUCTS_REQUEST,
      meta: { category },
    });

    const response = await API.get(
      `/products/category/${category}`
    );

    dispatch({
      type: FETCH_PRODUCTS_BY_CATEGORY,
      payload: {
        category,
        products: response.data,
      },
    });
  } catch (error) {
    console.error("Fetch by category error:", error);

    dispatch({
      type: FETCH_PRODUCTS_FAIL,
      meta: { category },
      payload: error.response?.data?.message || error.message,
    });
  }
};


// DELETE PRODUCT
export const deleteProduct = (productId) => async (dispatch) => {
  try {
    await API.delete(`/products/${productId}`);

    dispatch({
      type: DELETE_PRODUCT,
      payload: productId,
    });

    return { success: true };
  } catch (error) {
    console.error("Delete error:", error);

    return {
      success: false,
      error: error.response?.data?.message || error.message,
    };
  }
};


// FETCH SINGLE PRODUCT
export const fetchProductById = (id) => async (dispatch) => {
  dispatch({ type: FETCH_PRODUCT_BY_ID_REQUEST });

  try {
    const response = await API.get(`/products/${id}`);

    dispatch({
      type: FETCH_PRODUCT_BY_ID_SUCCESS,
      payload: response.data,
    });
  } catch (error) {
    console.error("Error fetching product:", error);

    dispatch({
      type: FETCH_PRODUCT_BY_ID_FAIL,
      payload: error.response?.data?.message || error.message,
    });
  }
};