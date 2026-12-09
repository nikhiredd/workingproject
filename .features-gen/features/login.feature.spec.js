// Generated from: features/login.feature
import { test } from "../../fixtures/fixture.ts";

test.describe('certificate creation', () => {

  test('Successful Login', async ({ Given, When, Then, And, loginPage, page }) => { 
    await Given('user launches banking application', null, { loginPage }); 
    await When('user enters username "Admin"', null, { loginPage }); 
    await And('user enters password "admin123"', null, { loginPage }); 
    await And('user clicks login button', null, { loginPage }); 
    await Then('dashboard should be displayed', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":5,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Given user launches banking application","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When user enters username \"Admin\"","stepMatchArguments":[{"group":{"start":21,"value":"\"Admin\"","children":[{"start":22,"value":"Admin","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"And user enters password \"admin123\"","stepMatchArguments":[{"group":{"start":21,"value":"\"admin123\"","children":[{"start":22,"value":"admin123","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":10,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"And user clicks login button","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Then dashboard should be displayed","stepMatchArguments":[]}]},
]; // bdd-data-end