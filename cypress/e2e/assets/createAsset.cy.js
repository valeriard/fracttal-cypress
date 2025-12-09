import { apiLogin } from "../../services/login.service";
import { getAssets, createAsset } from "../../services/asset.service";

describe("Creacion Activos vía API", () => {
  it("Debe crear un activo y validar que aumentó el total", () => {
    const email = Cypress.env('userEmail');;
    const password = Cypress.env('userPassword');
    const newName = "QA Activo " +  Date.now();

    apiLogin(email, password).then((token) => {

      // 1 - Obtener activos antes
      getAssets(token).then((initialAssets) => {
        const initialCount = initialAssets.length;
        cy.log("Activos iniciales: " + initialCount);

        // 2 - Crear activo
        createAsset(token, newName).then(() => {
          // 3 - Obtener activos después
          getAssets(token).then((finalAssets) => {
            const finalCount = finalAssets.length;

            // VALIDACIONES
            expect(finalCount).to.eq(initialCount + 1);
            const exists = finalAssets.some(a => a.field_1 === newName);
            expect(exists).to.be.true;

            console.log(
              `Activo '${newName}' creado correctamente. Total de activos: ${finalCount}`
            );
          });
        });
      });
    });
  });
});