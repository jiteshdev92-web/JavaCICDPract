Feature: Amazon Mobile Shopping

  Scenario Outline: Search and add mobile phone to cart
    Given the user navigates to Amazon
    When the user searches for "<brand> mobile"
    And the user selects the first "<brand>" mobile and clicks Add to Cart
    Then the product should be added to the cart successfully

    Examples:

      | brand |
      | Apple |
      | Oppo  |
      | Vivo  |
