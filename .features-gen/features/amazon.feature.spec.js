// Generated from: features\amazon.feature
import { test } from "../../steps/fixtures.ts";

test.describe('Amazon Mobile Shopping', () => {

  test.describe('Search and add mobile phone to cart', () => {

    test('Example #1', async ({ Given, When, Then, And, amazonPage }) => { 
      await Given('the user navigates to Amazon', null, { amazonPage }); 
      await When('the user searches for "Apple mobile"', null, { amazonPage }); 
      await And('the user selects the first "Apple" mobile and clicks Add to Cart', null, { amazonPage }); 
      await Then('the product should be added to the cart successfully'); 
    });

    test('Example #2', async ({ Given, When, Then, And, amazonPage }) => { 
      await Given('the user navigates to Amazon', null, { amazonPage }); 
      await When('the user searches for "Oppo mobile"', null, { amazonPage }); 
      await And('the user selects the first "Oppo" mobile and clicks Add to Cart', null, { amazonPage }); 
      await Then('the product should be added to the cart successfully'); 
    });

    test('Example #3', async ({ Given, When, Then, And, amazonPage }) => { 
      await Given('the user navigates to Amazon', null, { amazonPage }); 
      await When('the user searches for "Vivo mobile"', null, { amazonPage }); 
      await And('the user selects the first "Vivo" mobile and clicks Add to Cart', null, { amazonPage }); 
      await Then('the product should be added to the cart successfully'); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\amazon.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":8,"pickleLine":12,"tags":[],"steps":[{"pwStepLine":9,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given the user navigates to Amazon","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When the user searches for \"Apple mobile\"","stepMatchArguments":[{"group":{"start":22,"value":"\"Apple mobile\"","children":[{"start":23,"value":"Apple mobile","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And the user selects the first \"Apple\" mobile and clicks Add to Cart","stepMatchArguments":[{"group":{"start":27,"value":"\"Apple\"","children":[{"start":28,"value":"Apple","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then the product should be added to the cart successfully","stepMatchArguments":[]}]},
  {"pwTestLine":15,"pickleLine":13,"tags":[],"steps":[{"pwStepLine":16,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given the user navigates to Amazon","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When the user searches for \"Oppo mobile\"","stepMatchArguments":[{"group":{"start":22,"value":"\"Oppo mobile\"","children":[{"start":23,"value":"Oppo mobile","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":18,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And the user selects the first \"Oppo\" mobile and clicks Add to Cart","stepMatchArguments":[{"group":{"start":27,"value":"\"Oppo\"","children":[{"start":28,"value":"Oppo","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":19,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then the product should be added to the cart successfully","stepMatchArguments":[]}]},
  {"pwTestLine":22,"pickleLine":14,"tags":[],"steps":[{"pwStepLine":23,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given the user navigates to Amazon","stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When the user searches for \"Vivo mobile\"","stepMatchArguments":[{"group":{"start":22,"value":"\"Vivo mobile\"","children":[{"start":23,"value":"Vivo mobile","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":25,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And the user selects the first \"Vivo\" mobile and clicks Add to Cart","stepMatchArguments":[{"group":{"start":27,"value":"\"Vivo\"","children":[{"start":28,"value":"Vivo","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":26,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then the product should be added to the cart successfully","stepMatchArguments":[]}]},
]; // bdd-data-end