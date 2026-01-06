// TYPES
// 0 = combined
// 1 = inventory
// 2 = pos

const configType = 0; // Change this accordingly

const configList = [
  // COMBINED CONFIG
  {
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
        pullout: true,
      },
      sales: {
        generate_report: true,
        print_receipt: true,
        refund_items: true,
      },
      users: {
        list: true,
        add: true,
        view: true,
        edit: true,
      },
      settings: true,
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
        edit: true,
        pullout: true,
      },
      sales: {
        refund_items: true,
      },
    },

    cashier: {
      dashboard: true,
      checkout: true,
      sales: {
        print_receipt: true,
      },
      stocks: {
        inventory: true,
        view: true,
      },
      products: {
        list: true,
        view: true,
      },
    },
  },

  // INVENTORY CONFIG
  {
    admin: {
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
        edit: true,
        pullout: true,
      },
      sales: {
        generate_report: true,
        print_receipt: true,
        refund_items: true,
      },
      users: {
        list: true,
        add: true,
        view: true,
        edit: true,
      },
      settings: true,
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
        edit: true,
        pullout: true,
      },
      sales: {
        refund_items: true,
      },
    },

    cashier: {},
  },
  
  // POS CONFIG
  {
    admin: {
      dashboard: true,
      checkout: true,
      products: {
        list: true,
        view: true,
        update_price: true,
      },
      stocks: {
        inventory: true,
        view: true,
      },
      sales: {
        generate_report: true,
        print_receipt: true,
        refund_items: true,
      },
      users: {
        list: true,
        add: true,
        view: true,
        edit: true,
      },
      settings: true,
    },

    manager: {},

    cashier: {
      dashboard: true,
      checkout: true,
      sales: {
        print_receipt: true,
      },
      stocks: {
        inventory: true,
        view: true,
      },
      products: {
        list: true,
        view: true,
      },
    },
  },


];

export const rolePermissions = configList[configType];
