#Author: your.email@your.domain.com
Feature: LoginApi

  #Scenario: Title of your scenario
  # Given I want to write a step with precondition
  # And some other precondition
  #When I complete action
  #And some other action
  #And yet another action
  #Then I validate the outcomes
  #And check more outcomes
  Scenario Outline: Loginapi with credentials
    Given Get the tokens and Encrypt Login messgae and login to the user "<name>","<URL>","<Tokenpath>"
    When Pass the url and required data to get tokens and login "<name>","<BaseURI>","<Postpath>","<username>","<password>","<Loginpostpath>"
    Then validate the response of Encrypt login "<ExpectedResult>"

    Examples: 
      | name  | URL                                       | Tokenpath                                     | BaseURI                        | Postpath                           | username                    | password   | Loginpostpath                     | ExpectedResult |
      | Login | https://mobilememberstage.bluecrossma.com | memwebapi1_test/mobilekeyservice/v1/gettokens | https://bcbsma-test.apigee.net | /cryptohelpers/v1/clientencryption | elizabeth_magee@yopmail.com | Password1$ | /member/web/v1/access/memberlogin |            200 |
