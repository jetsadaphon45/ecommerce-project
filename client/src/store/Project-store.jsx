import axios from "axios";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { listCategory, createCategory, removeCategory } from "../api/category";
import { listProduct, searchFilters } from "../api/product";
import _ from "lodash";

const ProjectStore = (set, get) => ({
  user: null,
  token: null,
  categories: [],
  products: [],
  carts: [],
  

  logout: () => {
    set({
      user: null,
      token: null,
      categories: [],
      products: [],
      carts: [],
    });
  },

  actionLogin: async (form) => {
    const res = await axios.post("http://localhost:5001/api/login", form);

    set({
      user: res.data.payload,
      token: res.data.token,
    });

    return res;
  },

  /* ================= CART ================= */

  actionAddtoCart: (product) => {
    const carts = get().carts;

    const updateCart = [...carts, { ...product, count: 1 }];

    const uniqe = _.unionWith(updateCart, _.isEqual);

    set({ carts: uniqe });
  },

  actionUpdateQuantity: (productId, newQuantity) => {
    set((state) => ({
      carts: state.carts.map((item) =>
        item.id === productId
          ? { ...item, count: Math.max(1, newQuantity) }
          : item
      ),
    }));
  },

  actionRemoveProduct: (productId) => {
    set((state) => ({
      carts: state.carts.filter((item) => item.id !== productId),
    }));
  },

  getTotalPrice: () => {
    const carts = get().carts || [];

    return carts.reduce((total, item) => {
      return total + item.price * item.count;
    }, 0);
  },

  clearCart: () => set({ carts: [] }),

  /* ================= CATEGORY ================= */

  getCategory: async () => {
    try {
      const res = await listCategory();
      set({ categories: res.data });
    } catch (err) {
      console.log(err);
    }
  },

  addCategory: async (token, form) => {
    try {
      const res = await createCategory(token, form);

      set((state) => ({
        categories: [...state.categories, res.data],
      }));

      return res;

    } catch (err) {
      console.log(err);
    }
  },
  removeCategory: async (token, id) => {
  try {

    const res = await removeCategory(token, id)

    set((state) => ({
      categories: state.categories.filter((item) => item.id !== id)
    }))

    return res

  } catch (err) {
    console.log(err)
  }
},

  /* ================= PRODUCT ================= */

  getProduct: async (count) => {
    try {
      const res = await listProduct(count);
      set({ products: res.data });
    } catch (err) {
      console.log(err);
    }
  },

  actionSearchFilters: async (arg) => {
    try {
      const res = await searchFilters(arg);
      set({ products: res.data });
    } catch (err) {
      console.log(err);
    }
  },
});

const usePersist = {
  name: "Project-store",
  storage: createJSONStorage(() => localStorage),
};

const useProjectStore = create(persist(ProjectStore, usePersist));

export default useProjectStore;