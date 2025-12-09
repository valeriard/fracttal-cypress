Cypress.Commands.add("apiLogin", () => {
  cy.request({
    method: "POST",
    url: "/rpc/login_new",
    body: {
      email: Cypress.env("EMAIL"),
      password: Cypress.env("PASSWORD"),
      id_company: 4862,
      id_server: "AMERICAN",
      description: "DMO SQA Fracttal",
      platform: "Fracttal/5.2.01 web"
    }
  }).then((resp) => {
    expect(resp.status).to.eq(200);
    expect(resp.body.success).to.be.true;

    const token = resp.body.data.token;
    
    Cypress.env("TOKEN", token);
  });
});