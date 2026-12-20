Feature: PDF Upload API Validation

  Scenario: Upload valid PDF and validate response
    When the user uploads a valid PDF file to the API endpoint
    Then the API should return a 200 success status with file details

  Scenario: Upload oversized PDF and validate size error
    When the user uploads an oversized PDF file of 3 MB to the API endpoint
    Then the API should reject the request with a payload size error