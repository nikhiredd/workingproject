Feature: certificate creation 

Feature: Banking Login

  Scenario: Successful Login

    Given user launches banking application

    When user enters username "Admin"

    And user enters password "admin123"

    And user clicks login button

    Then dashboard should be displayed 