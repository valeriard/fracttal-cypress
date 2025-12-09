import CryptoJS from "crypto-js";

export function apiLogin(email, password, idCompany = 191801366810422) {
  const hashedPassword = password; //CryptoJS.MD5(password).toString();

  return cy.request({
    method: "POST",
    url: "https://one.fracttal.com/rpc/login_new",
    headers: {
      "Content-Type": "application/json",
    },
    body: {
      email,
      password: hashedPassword,
      id_company: idCompany,
      id_server: "FREE",
      description: "HOLIDAY INN BEACH OCEANFRONT",
      platform: "Fracttal/5.2.01 web"
    },
  }).then((resp) => {
    // Logs de depuración desde el service
    console.log("=== LOGIN RESPONSE (console) ===");
    console.log(resp.body);

    cy.log("=== LOGIN RESPONSE (cy.log) ===");
    cy.log(JSON.stringify(resp.body, null, 2));
    expect(resp.status).to.eq(200);
    expect(resp.body.success).to.eq(true);

    const token = resp.body.data.token;
    window.localStorage.setItem("token", token);

     return cy.wrap(token);
  });
}