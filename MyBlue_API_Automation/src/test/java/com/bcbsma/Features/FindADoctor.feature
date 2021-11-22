Feature: Find a doctor

  #API Description: Network Summary API will return all the network names and the current network name of
  # 1 - Get Network names and current network name in network tab Success Scenario with validation against source
  @tst
  Scenario Outline: Get Network names and current network name in network tab Success Scenario
    Given Get the tokens and Encrypt Login messgae and login to the user "<URL>","<Tokenpath>","<BaseURI>","<Postpath>","<Username>","<Password>","<Loginpostpath>"
    When User submits the GET API Networksummary request for "<ScenarioName>","<Testcasedescription>","<Networksummaryapi>","<XClientName>","<XClientVersion>","<Username>"
    Then Networksummary response status errorCode should be "<ExpectedResult>"

    Examples: 
      | URL                                       | Tokenpath                                     | BaseURI                        | Postpath                           | Username                  | Password   | Loginpostpath                     | ScenarioName              | Testcasedescription  | Networksummaryapi                                                       | XClientName | XClientVersion | ContentType      | ExpectedResult |
      | https://mobilememberstage.bluecrossma.com | memwebapi1_test/mobilekeyservice/v1/gettokens | https://bcbsma-test.apigee.net | /cryptohelpers/v1/clientencryption | victor.macdon@yopmail.com | Password1$ | /member/web/v3/access/memberlogin | NetworktabForIndivialuser | TC001_Networksummary | https://bcbsma-test.apigee.net/digital/find-a-doctor/v1/network-summary | WEB         | 21.6.1.9       | application/json |            200 |

  #API Description:  Review Questions API will return the set of questions for Doctors rating and review
  # 3 - Get Review Questions in Rate This provider section in Doctor Profile Page
  @tst
  Scenario Outline: Get Network names and current network name in network tab Success Scenario
    Given Get the tokens and Encrypt Login messgae and login to the user "<URL>","<Tokenpath>","<BaseURI>","<Postpath>","<Username>","<Password>","<Loginpostpath>"
    When User submits the GET API ReviewQuestions request for "<ScenarioName>","<Testcasedescription>","<Reviewquestionsapi>","<XClientName>","<XClientVersion>","<Username>"
    Then ReviewQuestions response status Code should be "<ExpectedResult>"

    Examples: 
      | URL                                       | Tokenpath                                     | BaseURI                        | Postpath                           | Username                  | Password   | Loginpostpath                     | ScenarioName                     | Testcasedescription    | Reviewquestionsapi                                                                  | XClientName | XClientVersion | ContentType      | ExpectedResult |
      | https://mobilememberstage.bluecrossma.com | memwebapi1_test/mobilekeyservice/v1/gettokens | https://bcbsma-test.apigee.net | /cryptohelpers/v1/clientencryption | victor.macdon@yopmail.com | Password1$ | /member/web/v3/access/memberlogin | ReviewQuestionsforIndividualUser | TC003_Review Questions | https://bcbsma-test.apigee.net/digital/find-a-doctor/v1/providers/reviews/questions | WEB         | 21.6.1.9       | application/json |            200 |
