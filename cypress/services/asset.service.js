const RPC_URL = "https://one.fracttal.com/rpc/proxy";

/** Obtener lista de activos */
export function getAssets(token) {
  return cy.request({
    method: "POST",
    url: RPC_URL,
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: [
      {
        id: crypto.randomUUID(),
        jsonrpc: "2.0",
        method: "inventories.items_list",
        params: {
          filter: [],
          sort: [{ property: "id_type_item", direction: "asc" }],
          group:{},
          page: 1,
          limit: 200,
          start: 0,
          is_tree: true,
          node: null,
          id_type_item: 0,
          id_type_item_not: "3,4,5,",
          id_location:null
        },
      },
    ],
  }).then((resp) => {
    // Logs de depuración desde el service
    console.log("=== LOGIN RESPONSE (console) ===");
    console.log(resp.body);
    expect(resp.status).to.eq(200);
    return resp.body[0].result.data;
  });
}


/** Crear un activo */
export function createAsset(token, name) {
  const uuid = crypto.randomUUID();

  const body = [
    {
      id: uuid,
      jsonrpc: "2.0",
      method: "inventories.item_insert",
      params: {
        id: uuid,
        active: true,
        available: true,
        is_serial_control: false,
        description: name,
        code: "",
        path_image: "",
        field_1: name,
        field_2: "",
        field_3: "",
        field_4: "",
        field_5: "",
        field_6: "",
        barcode: "",
        id_priority: null,
        id_type_item: 2,
        visible_to_all: false,
        hours_average_daily_use: 86400,
        total_cost: 0,
        total_replacement_cost: 0,
        salvage_value: 0,
      },
    },
  ];

  return cy.request({
    method: "POST",
    url: RPC_URL,
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body,
  }).then((resp) => {
    expect(resp.status).to.eq(200);
    expect(resp.body[0].result.success).to.eq(true);
    return uuid; // devolvemos ID interno
  });
}