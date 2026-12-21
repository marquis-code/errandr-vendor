import { ref, reactive } from 'vue';
import { products_api } from "@/api_factory/modules/products";
import { menu_items_api } from "@/api_factory/modules/menu-items";
import { useCustomToast } from "@/composables/core/useCustomToast";
import { useLoader } from "@/composables/core/useLoader";
import { useUser } from "@/composables/modules/auth/user";
import { useVendorProfile } from "@/composables/modules/vendors";

/**
 * The vendor axios interceptor resolves 4xx errors as `{ type: 'ERROR', ... }`
 * so pages can show a specific message instead of throwing. Every mutation
 * here has to treat that response as failure; otherwise a 400 can trigger a
 * green "added" toast while the product was never saved.
 */
const isApiError = (res: any) =>
  !res || res?.type === 'ERROR' || (typeof res?.status === 'number' && res.status >= 400);

export const useVendorProducts = () => {
  const { showToast } = useCustomToast();
  const { startLoading, stopLoading } = useLoader();
  const { profile, isFoodVendor } = useVendorProfile();
  const products = ref<any[]>([]);
  const loading = ref(false);

  const fetchProducts = async () => {
    loading.value = true;
    try {
      console.log('--- fetchProducts Debug ---');
      console.log('profile.value:', profile.value);
      console.log('isFoodVendor.value:', isFoodVendor.value);
      const api = isFoodVendor.value ? menu_items_api : products_api;
      console.log('Selected API:', isFoodVendor.value ? 'menu_items_api' : 'products_api');
      const res = await api.getProducts();
      if (isApiError(res)) return;
      products.value = Array.isArray(res?.data) ? res.data : [];
    } catch (e) { /* Error handled by axios */ }
    finally {
      loading.value = false;
    }
  };

  const createProduct = async (payload: any) => {
    startLoading('Adding your meal to the menu... 🥘');
    try {
      const api = isFoodVendor.value ? menu_items_api : products_api;
      const res = await api.createProduct(payload);
      if (isApiError(res) || !res?.data) return null;
      showToast({
        title: "Product Added! 🎉",
        message: `${payload.name} is now live and hungry students are watching!`,
        toastType: "success",
      });
      await fetchProducts();
      return res.data;
    } catch (e) {
      return null;
    } finally {
      stopLoading();
    }
  };

  const updateProduct = async (id: string, payload: any) => {
    startLoading('Updating your menu item... 🔄');
    try {
      const api = isFoodVendor.value ? menu_items_api : products_api;
      const res = await api.updateProduct(id, payload);
      if (isApiError(res)) return false;
      showToast({
        title: "Product Updated",
        message: "Your menu changes have been saved successfully.",
        toastType: "success",
      });
      await fetchProducts();
      return true;
    } catch (e) {
      return false;
    } finally {
      stopLoading();
    }
  };

  const deleteProduct = async (id: string) => {
    startLoading('Removing item from menu... 🗑️');
    try {
      const api = isFoodVendor.value ? menu_items_api : products_api;
      const res = await api.deleteProduct(id);
      if (isApiError(res)) return false;
      showToast({
        title: "Product Deleted",
        message: "The item has been removed from your store.",
        toastType: "success",
      });
      await fetchProducts();
      return true;
    } catch (e) {
      return false;
    } finally {
      stopLoading();
    }
  };

  const toggleAvailability = async (id: string) => {
    try {
      const api = isFoodVendor.value ? menu_items_api : products_api;
      const res = await api.toggleAvailability(id);
      if (isApiError(res)) return false;
      await fetchProducts();
      return true;
    } catch (e) {
      return false;
    }
  };

  return { products, loading, isFoodVendor, fetchProducts, createProduct, updateProduct, deleteProduct, toggleAvailability };
};

export const useVendorCategories = () => {
  const { showToast } = useCustomToast();
  const { startLoading, stopLoading } = useLoader();
  const { profile, isFoodVendor } = useVendorProfile();
  const categories = ref<any[]>([]);
  const loading = ref(false);

  const fetchCategories = async () => {
    loading.value = true;
    try {
      const api = isFoodVendor.value ? menu_items_api : products_api;
      const res = await api.getCategories();
      if (isApiError(res)) return;
      categories.value = Array.isArray(res?.data) ? res.data : [];
    } catch (e) { /* Error handled by axios */ }
    finally {
      loading.value = false;
    }
  };

  const createCategory = async (payload: any) => {
    startLoading('Creating category...');
    try {
      const api = isFoodVendor.value ? menu_items_api : products_api;
      const res = await api.createCategory(payload);
      if (isApiError(res) || !res?.data) return null;
      showToast({
        title: "Category Created",
        message: `"${payload.name}" is now available to organize your menu.`,
        toastType: "success",
      });
      await fetchCategories();
      return res.data;
    } catch (e) {
      return null;
    } finally {
      stopLoading();
    }
  };

  const updateCategory = async (id: string, payload: any) => {
    startLoading('Saving category...');
    try {
      const api = isFoodVendor.value ? menu_items_api : products_api;
      const res = await api.updateCategory(id, payload);
      if (isApiError(res)) return false;
      await fetchCategories();
      return true;
    } catch (e) {
      return false;
    } finally {
      stopLoading();
    }
  };

  const deleteCategory = async (id: string) => {
    startLoading('Deleting category...');
    try {
      const api = isFoodVendor.value ? menu_items_api : products_api;
      const res = await api.deleteCategory(id);
      if (isApiError(res)) return false;
      await fetchCategories();
      return true;
    } catch (e) {
      return false;
    } finally {
      stopLoading();
    }
  };

  return { categories, loading, fetchCategories, createCategory, updateCategory, deleteCategory };
};

export const useVendorAddOnGroups = () => {
  const { showToast } = useCustomToast();
  const { startLoading, stopLoading } = useLoader();
  const { isFoodVendor } = useVendorProfile();
  const addOnGroups = ref<any[]>([]);
  const loading = ref(false);

  const fetchAddOnGroups = async () => {
    // Add-ons are a menu concept too — 403 for a pharmacy, and the toast is meaningless there.
    if (!isFoodVendor.value) {
      addOnGroups.value = [];
      return;
    }
    loading.value = true;
    try {
      const res = await menu_items_api.getAddOns();
      if (isApiError(res)) return;
      addOnGroups.value = Array.isArray(res?.data) ? res.data : [];
    } catch (e) { /* Error handled by axios */ }
    finally {
      loading.value = false;
    }
  };

  const createAddOnGroup = async (payload: any) => {
    startLoading('Adding your add-on group... ➕');
    try {
      const res = await menu_items_api.createAddOn(payload);
      if (isApiError(res) || !res?.data) return null;
      showToast({ title: "Add-On Group Added!", message: "Your add-on group is now live.", toastType: "success" });
      await fetchAddOnGroups();
      return res.data;
    } catch (e) {
      return null;
    } finally { stopLoading(); }
  };

  const updateAddOnGroup = async (id: string, payload: any) => {
    startLoading('Updating add-on group... 🔄');
    try {
      const res = await menu_items_api.updateAddOn(id, payload);
      if (isApiError(res)) return false;
      showToast({ title: "Add-On Group Updated", message: "Changes saved.", toastType: "success" });
      await fetchAddOnGroups();
      return true;
    } catch (e) {
      return false;
    } finally { stopLoading(); }
  };

  const deleteAddOnGroup = async (id: string) => {
    startLoading('Removing add-on group... 🗑️');
    try {
      const res = await menu_items_api.deleteAddOn(id);
      if (isApiError(res)) return false;
      showToast({ title: "Add-On Group Deleted", message: "The group has been removed.", toastType: "success" });
      await fetchAddOnGroups();
      return true;
    } catch (e) {
      return false;
    } finally { stopLoading(); }
  };

  return { addOnGroups, loading, fetchAddOnGroups, createAddOnGroup, updateAddOnGroup, deleteAddOnGroup };
};

export const useVendorPacks = () => {
  const { showToast } = useCustomToast();
  const { startLoading, stopLoading } = useLoader();
  const { isFoodVendor } = useVendorProfile();
  const packs = ref<any[]>([]);
  const loading = ref(false);

  const fetchPacks = async () => {
    // Combo packs are a menu concept. Asking for them from a pharmacy — or any non-food store —
    // returns 403 and the interceptor turns that into a red toast about menu features, which is
    // noise on a page that never offered packs.
    if (!isFoodVendor.value) {
      packs.value = [];
      return;
    }
    loading.value = true;
    try {
      const res = await menu_items_api.getPacks();
      if (isApiError(res)) return;
      packs.value = Array.isArray(res?.data) ? res.data : [];
    } catch (e) { /* Error handled by axios */ }
    finally { loading.value = false; }
  };

  const createPack = async (payload: any) => {
    startLoading('Creating combo pack... 🎁');
    try {
      const res = await menu_items_api.createPack(payload);
      if (isApiError(res) || !res?.data) return null;
      showToast({ title: "Combo Pack Created!", message: "Your combo pack is ready.", toastType: "success" });
      await fetchPacks();
      return res.data;
    } catch (e) {
      return null;
    } finally { stopLoading(); }
  };

  const updatePack = async (id: string, payload: any) => {
    startLoading('Updating combo pack... 🔄');
    try {
      const res = await menu_items_api.updatePack(id, payload);
      if (isApiError(res)) return false;
      showToast({ title: "Combo Pack Updated", message: "Changes saved.", toastType: "success" });
      await fetchPacks();
      return true;
    } catch (e) {
      return false;
    } finally { stopLoading(); }
  };

  const deletePack = async (id: string) => {
    startLoading('Removing combo pack... 🗑️');
    try {
      const res = await menu_items_api.deletePack(id);
      if (isApiError(res)) return false;
      showToast({ title: "Combo Pack Deleted", message: "The pack has been removed.", toastType: "success" });
      await fetchPacks();
      return true;
    } catch (e) {
      return false;
    } finally { stopLoading(); }
  };

  return { packs, loading, fetchPacks, createPack, updatePack, deletePack };
};

