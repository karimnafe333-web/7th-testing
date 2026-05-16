import FavouritePage from "../support/POM/favourite-pom";
const favPage = new FavouritePage();
FavouritePage
describe('adding to fav module',()=>{
    before(function () {
        cy.fixture("example").then(function (data) {
          globalThis.data = data;
        });
    });
    beforeEach(function () {
      favPage.favNavigation();
      favPage.searchForProduct();
    })
    it('1-add to favourites when logged in',()=>{
    favPage.loginUser();
    favPage.favNavigation();
    favPage.searchForProduct();
     favPage.addToFav();
     favPage.favAssertions();
 
    });
    it('2-remove from favourites',()=>{
    favPage.loginUser();
    favPage.visitFavouritesPage();
    cy.wait(3000);
    favPage.removeFromFav();
    favPage.removeFavAssertions();
    });
    it('3-add to favourites not signed in',()=>{
     favPage.addToFav();
    favPage.WithoutLoginAssertions();
    });
});






