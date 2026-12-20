// Generated from: features\pdf-upload.feature
import { test } from "../../steps/fixtures.ts";

test.describe('PDF Upload API Validation', () => {

  test('Upload valid PDF and validate response', async ({ When, Then, request }) => { 
    await When('the user uploads a valid PDF file to the API endpoint', null, { request }); 
    await Then('the API should return a 200 success status with file details'); 
  });

  test('Upload oversized PDF and validate size error', async ({ When, Then, request }) => { 
    await When('the user uploads an oversized PDF file of 3 MB to the API endpoint', null, { request }); 
    await Then('the API should reject the request with a payload size error'); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\pdf-upload.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Action","textWithKeyword":"When the user uploads a valid PDF file to the API endpoint","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Outcome","textWithKeyword":"Then the API should return a 200 success status with file details","stepMatchArguments":[]}]},
  {"pwTestLine":11,"pickleLine":7,"tags":[],"steps":[{"pwStepLine":12,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When the user uploads an oversized PDF file of 3 MB to the API endpoint","stepMatchArguments":[{"group":{"start":42,"value":"3"},"parameterTypeName":"int"}]},{"pwStepLine":13,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then the API should reject the request with a payload size error","stepMatchArguments":[]}]},
]; // bdd-data-end