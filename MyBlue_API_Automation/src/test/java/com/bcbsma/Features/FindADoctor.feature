Feature: Find a doctor

#API Description: Network Summary API will return all the network names and the current network name of 


# 1 - Get Network Names And Current Network Name In Network Tab_Success Scenario
@tst
Scenario Outline: Get Network Names and Current Network Name In Network Tab_Success Scenario
Given Get the tokens and Encrypt Login messgae and login to the user "<Username>","<Password>","<TokenTestDescription>","<LoginEncryptDescription>","<LoginDescription>"
When User submits the GET API Networksummary request for "<ScenarioName>","<Testcasedescription>","<XClientName>","<XClientVersion>","<Username>"
Then Networksummary response status responseCode should be "<ExpectedResult>"

Examples:
|Username                 |Password  |TokenTestDescription|LoginEncryptDescription        |LoginDescription                 |ScenarioName             |Testcasedescription |Networksummaryapi                                                      |XClientName|XClientVersion|username                  |ExpectedResult|
|victor.macdon@yopmail.com|Password1$|TC_001Get_the_Tokens|TC_001Get_the_Encrypted_message|TC_001Authentication_confirmation|NetworktabForIndivialuser|TC001_Networksummary|https://bcbsma-test.apigee.net/digital/find-a-doctor/v1/network-summary|WEB        |21.6.1.9      |victor.macdon@yopmail.com |200         |

  

  # 2 - Get Network names Error Scenario validation with Null parameters
@tst 
Scenario Outline: Get Network Names and Current Network Name In Network Tab_Error Scenario
Given Get the tokens and Encrypt Login messgae and login to the user "<Username>","<Password>","<TokenTestDescription>","<LoginEncryptDescription>","<LoginDescription>"
When User submits the GET API Networksummary request with null values "<ScenarioName>","<Testcasedescription>","<XClientName>","<XClientVersion>","<Username>"
Then networksummary response Errormessage is "<Errormessage>","<Responsecode>"



Examples:
|Username                 |Password  |TokenTestDescription|LoginEncryptDescription        |LoginDescription                 |ScenarioName             |Testcasedescription |Networksummaryapi                                                      |XClientName|XClientVersion|username                  |Errormessage                                  |Responsecode|
|victor.macdon@yopmail.com|Password1$|TC_001Get_the_Tokens|TC_001Get_the_Encrypted_message|TC_001Authentication_confirmation|NetworktabForIndivialuser|TC001_Networksummary|https://bcbsma-test.apigee.net/digital/find-a-doctor/v1/network-summary|WEB        |21.6.1.9      |victor.macdon@yopmail.com |The system is temporarily unavailable         |404|


  
  # 3 - Get Network names response values validation
@tst 
Scenario Outline: Get Network Names and Current Network Name In Network Tab_Key values validation
Given Get the tokens and Encrypt Login messgae and login to the user "<Username>","<Password>","<TokenTestDescription>","<LoginEncryptDescription>","<LoginDescription>"
When User submits the GET API Networksummary request for "<ScenarioName>","<Testcasedescription>","<XClientName>","<XClientVersion>","<Username>"
Then networksummary response structure should contain "<FirstName>","<LastName>","<Relationship>","<NetworkId>","<Networkname>","<PlanIndicator>"

Examples:

|Testcasedescription                      |Username                 |Password  |TokenTestDescription|LoginEncryptDescription|LoginDescription|Networksummaryapi                                                        |XClientName|XClientVersion|FirstName|LastName|Relationship|NetworkId|Networkname|PlanIndicator|
|TC003_Networksummary_response validation |victor.macdon@yopmail.com|Password1$|TC_001Get_the_Tokens |TC_001Authentication_confirmation|TC_001Authentication_confirmation|https://bcbsma-test.apigee.net/digital/find-a-doctor/v1/network-summary |WEB       |21.6.1.9      |Victor   |Macdon |SELF         |311005011|HMO BLUE|true|




  #API Description:  Review Questions API will return the set of questions for Doctors rating and review
  # 4 - Get Review Questions in Rate This provider section in Doctor Profile Page
  @tst
  Scenario Outline: Get Review Questions in Rate This provider section in Doctor Profile Page
    Given Get the tokens and Encrypt Login messgae and login to the user "<Username>","<Password>","<TokenTestDescription>","<LoginEncryptDescription>","<LoginDescription>"
    When User submits the GET API ReviewQuestions request for "<ScenarioName>","<Testcasedescription>","<XClientName>","<XClientVersion>","<Username>"
    Then ReviewQuestions response status Code should be "<ExpectedResult>"

Examples:
       
|Username                  |Password   |ScenarioName             |TokenTestDescription|LoginEncryptDescription        |LoginDescription                  |Testcasedescription          |XClientName| XClientVersion|ExpectedResult|
|victor.macdon@yopmail.com|Password1$ |ReviewQuestionsforIndividualUser |TC_001Get_the_Tokens|TC_001Get_the_Encrypted_message|TC_001Authentication_confirmation |TC003_Review Questions         |WEB        |21.6.1.9       |200|

   #API Description: Procedure Summary API will return the list of procedures in alphabetical order
   # 5- Get procedures list from FAD search bar
   
   @tst
   Scenario Outline: Get the list of procedures_success scenario
   Given Get the tokens and Encrypt Login messgae and login to the user "<Username>","<Password>","<TokenTestDescription>","<LoginEncryptDescription>","<LoginDescription>"
    When User submits the GET API Procedure summary request for "<ScenarioName>","<Testcasedescription>","<XClientName>","<XClientVersion>","<Username>"
    Then Procedure summary response status Code should be "<ExpectedResult>"

Examples:
       
|Username                  |Password   |ScenarioName             |TokenTestDescription|LoginEncryptDescription        |LoginDescription                  |Testcasedescription          |XClientName| XClientVersion|ExpectedResult|
|victor.macdon@yopmail.com|Password1$ |ProceduresearchforIndividualUser |TC_001Get_the_Tokens|TC_001Get_the_Encrypted_message|TC_001Authentication_confirmation |TC005_Procedure summary         |WEB        |21.6.1.9       |200|

   # 6 - Get Network names Error Scenario validation with Null parameters
@tst 
Scenario Outline: Get the list of error scenario
Given Get the tokens and Encrypt Login messgae and login to the user "<Username>","<Password>","<TokenTestDescription>","<LoginEncryptDescription>","<LoginDescription>"
When User submits the GET API Procedure summary request with no FADVendormember number "<ScenarioName>","<Testcasedescription>","<XClientName>","<XClientVersion>","<Username>"
Then Procedure summary response Errormessage is "<Errormessage>","<Responsecode>"



Examples:
|Username                 |Password  |TokenTestDescription|LoginEncryptDescription        |LoginDescription                 |ScenarioName             |Testcasedescription    |XClientName|XClientVersion|Username                                       |Errormessage                                                        |Responsecode|
|victor.macdon@yopmail.com|Password1$|TC_001Get_the_Tokens|TC_001Get_the_Encrypted_message|TC_001Authentication_confirmation|Proceduresummarywithnullparameters|TC006_proceduresummaryerrorscenario|WEB        |21.6.1.9      |victor.macdon@yopmail.com |Required String parameter 'vendorMemberNumber' is not present         |400|

  
 
   
   
