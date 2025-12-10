export const rolePermissions = {
  admin: {
    dashboard: true,
    checkout: true,
    products: {
      list: true,
      view: true,
      add: true,
      edit: true,
      update_price: true,
    },
    stocks: {
      inventory: true,
      initial: true,
      intransit: true,
      delivered: true,
      cancelled: true,
      add: true,
      view: true,
      edit: true,
      pullout: true
    },
    sales: {
      generate_report: true,
    },
    users: {
      list: true,
      add: true,
      view: true,
      edit: true,
    },
    settings: true
  },

  manager: {
    dashboard: true,
    products: {
      list: true,
      view: true,
      add: true,
      edit: true,
      update_price: true,
    },
    stocks: {
      inventory: true,
      initial: true,
      intransit: true,
      delivered: true,
      cancelled: true,
      add: true,
      view: true,
      edit: true
    },
    sales: true,
  },

  cashier: {
    dashboard: true,
    checkout: true,
    sales: true,
    stocks: {
      inventory: true,
      view: true
    },
    products: {
      list: true,
      view: true
    }
  },
};
