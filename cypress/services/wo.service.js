class WorkOrderService {

  createWO(payload) {
    return cy.request({
      method: "POST",
      url: "/rpc/workorders_create",
      headers: {
        Authorization: `Bearer ${Cypress.env("TOKEN")}`
      },
      body: payload
    });
  }
}

module.exports = new WorkOrderService();