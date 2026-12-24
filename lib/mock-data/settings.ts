
export type BusinessSettings = {
  businessName: string;
  legalName: string;
  email: string;
  phone: string;
  website: string;
};

export type StoreSettings = {
  storeName: string;
  storeCode: string;
  address: string;
  city: string;
  country: string;
};

export type RegionalSettings = {
  currency: "MAD";
  timezone: string;
  language: "fr" | "en" | "ar";
  dateFormat: "DD/MM/YYYY" | "MM/DD/YYYY";
};

export type InventorySettings = {
  defaultLowStockThreshold: number;
  allowNegativeStock: boolean;
  trackStockByVariant: boolean;
};

export type ReceiptSettings = {
  showBusinessName: boolean;
  showBusinessPhone: boolean;
  footerMessage: string;
};

export type RetailSettings = {
  business: BusinessSettings;
  store: StoreSettings;
  regional: RegionalSettings;
  inventory: InventorySettings;
  receipt: ReceiptSettings;
};

export const initialSettings: RetailSettings = {
  business: {
    businessName: "Lunelle",
    legalName: "",
    email: "",
    phone: "",
    website: "",
  },

  store: {
    storeName: "Lunelle Store",
    storeCode: "STORE-001",
    address: "",
    city: "Meknes",
    country: "Morocco",
  },

  regional: {
    currency: "MAD",
    timezone: "Africa/Casablanca",
    language: "fr",
    dateFormat: "DD/MM/YYYY",
  },

  inventory: {
    defaultLowStockThreshold: 5,
    allowNegativeStock: false,
    trackStockByVariant: true,
  },

  receipt: {
    showBusinessName: true,
    showBusinessPhone: true,
    footerMessage: "Merci pour votre visite !",
  },
};
