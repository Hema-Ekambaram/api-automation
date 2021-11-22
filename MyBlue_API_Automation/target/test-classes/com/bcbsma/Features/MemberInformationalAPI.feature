Feature: Member

#API Description: Member Information API

# 1 - Success scenario - Get member by subscriber ID and member ID
#@Smoke
Scenario Outline: Get Member By Subscriber ID and member ID Validation for success scenarios 
Given Member request with Subscribernumber and memberId "<Subscribernumber>" , "<memberID>"
When user submits the GET API request for "<Test case description>"
Then member response should be successful
And status errorCode should be "0"
And response body should contain member details

Examples:
|Test case description            								 |		Subscribernumber   | memberID |
|Get Member by subscribernumber & memberID 			   |		240764773          | 01				|
|Get Member by subscribernumber & null memberID    |		240764773          | 				  |



# 2 - Error scenario - Get member by subscriber ID and member ID
#@Smoke
Scenario Outline: Get Member By Subscriber ID and member ID Validation for error scenarios 
Given Member request with Subscribernumber and memberId "<Subscribernumber>" , "<memberID>"
When user submits the GET API request for "<Test case description>"
Then member response should be successful with "<Response code>"
And error code should be "<Errorcode>"


Examples:
|Test case description            				 			  |		Subscribernumber   | memberID | Errorcode | Response code |
|Get Member by subscribernumber & memberID error  |		999999999          | 00				| 10020			| 200						|



# 3 - Success scenario - Get member by firstname lastname DOB 
#@Smoke
Scenario Outline: Get Member By firstname lastname birthdate for success scenario
Given Member request with firstname lastname birthdate pagination "<Firstname>", "<Lastname>", "<Birthdate>", "<page>", "<size>"
When user submits the GET API request for "<Test case description>"
Then member response should be successful
And status errorCode should be "0"
And response body should contain member details

Examples:
|Test case description    									  |		Firstname   |		Lastname  					| 		Birthdate |		page | size |
|Get Member by firstname lastname birthdate   |			arny			|		Killeclqlh					|		1959-07-19  |				 |			|
|Get Member by firstname lastname birthdate   |			arny			|		Killeclqlh					|		1959-07-19  |		0		 |	10	|


# 4 - Error scenario - Get member by firstname lastname DOB 
@Smoke
Scenario Outline: Get Member By firstname lastname birthdate for error scenario
Given Member request with firstname lastname birthdate pagination "<Firstname>", "<Lastname>", "<Birthdate>", "<page>", "<size>"
When user submits the GET API request for "<Test case description>"
Then member response should be successful with "<Response code>"
And error code should be "<Errorcode>"

Examples:
|Test case description    									  			|		Firstname   |		Lastname  					| 	Birthdate 	|		page | size |	Errorcode | Response code|
|Get Member by firstname lastname birthdate   			|			arny			|		Killeclqlh					|		1959-07-19  |		5		 |	10	| 10020			|200  |
|Get Member by unmatching firstname lastname DOB		|			arny			|		Killeclqlh					|	  2000-01-01	|				 |			| 10020			|200	|
|Get Member by lastname and missing DOB				 			|								|		Bleslitfoko					|							  |				 |			| 10020			|400	|
|Get Member by birthname and DOB without params			|								|												|	  						|				 |			| 10020			|400	|

