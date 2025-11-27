Feature: Calculate Holiday Entitlement for an irregular-hours employee

  Scenario: Employee working irregular hours and leaving part way through the leave year
    Given I navigate to the "Calculate your holiday entitlement" service
    When I select "Yes" for irregular hours or part-year work
    And I enter the leave year start date "01" "02" "2024"
    And I choose to base the entitlement on "days worked per week"
    And I choose the holiday calculation type "for someone leaving part way through a leave year"
    And I enter the employment end date "01" "02" "2025"
    And I enter "5" days worked per week
    Then I should see the calculated holiday entitlement
