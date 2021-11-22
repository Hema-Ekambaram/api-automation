Feature: Group Organization

#API Description: Group Organization Information API

# 1 - Get Organization By Active flag Success Scenario
@Regression
Scenario Outline: Get Organization details By Active flag for success scenarios
Given Organization request with "<Test case description>","<active>","<page>","<size>" and headers "<X-ClientName>","<X-UserId>","<X-TrackingId>","<X-ClientSessionId>","<X-SubmitDateTime>","<X-UserRole>","<X-Mgwapp-Id>"
When user submits the GET API Organization request for "<Test case description>"
Then Organization response should be successful
And Organization response status errorCode should be "0"
And Organization response fields validation against DB
And Organization audit validation against DB using "<Audit required>"
And Organization payload validation against DB using "<Payload required>"

Examples:
|Test case description            		    |active   |X-ClientName    |X-UserId		|X-TrackingId     |X-ClientSessionId  |X-SubmitDateTime	|X-UserRole	    |X-Mgwapp-Id		|Audit required  |Payload required   |page   |size  |Scenario Name|
#|TC012_Groups with active - true 				  |true     |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	|UserRole1 	    |Mgwapp-Id1 	  |Y  			       |Y   				       |1		   |8		  |OrganizationByActiveflag
#|TC013_Groups with active - false 				|true     |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	|UserRole1 	    |Mgwapp-Id1 		|Y  			       |Y   				       |1	   	 |8		  |



# 2 - Get Organization By Active flag Error Scenario
@Regression
Scenario Outline: Get Organization details By Active flag for error scenarios
Given Organization request with "<Test case description>","<active>","<page>","<size>" and headers "<X-ClientName>","<X-UserId>","<X-TrackingId>","<X-ClientSessionId>","<X-SubmitDateTime>","<X-UserRole>","<X-Mgwapp-Id>"
When user submits the GET API Organization request for "<Test case description>"
Then Organization response should be successful
And Organization response Errorcode is "<errorcode>"
And Organization response Errormessage is "<errormessage>"
And Organization audit validation against DB using "<Audit required>"
And Organization payload validation against DB using "<Payload required>"

Examples:
|Test case description            		     			 				 |active	|errorcode    |errormessage				 |X-ClientName    |X-UserId		|X-TrackingId     |X-ClientSessionId  	|X-SubmitDateTime	  |X-UserRole	    |X-Mgwapp-Id		|page | size |sc name| resp code|
|TC017_Active field with Incorrect or invalid value			 |true1   |errorcode    |errormessage        |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		 |8		| 
|TC018_Active field as null		  	      			 		 			 |      	|errorcode    |errormessage        |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|Y  			 |Y   				 |1		 |8		|

# 3 - Get Organization By GroupNumber Success Scenario
@Regression
Scenario Outline: Get Organization details By GroupNumber for success scenarios
Given Organization request with "<Test case description>","<groupNumber>","<page>","<size>" and headers "<X-ClientName>","<X-UserId>","<X-TrackingId>","<X-ClientSessionId>","<X-SubmitDateTime>","<X-UserRole>","<X-Mgwapp-Id>"
When user submits the GET API Organization request for "<Test case description>"
Then Organization response should be successful
And Organization response status errorCode should be "0"
And Organization response fields validation against DB
And Organization audit validation against DB using "<Audit required>"
And Organization payload validation against DB using "<Payload required>"

Examples:
|Test case description            		    |groupNumber		   	 |X-ClientName    |X-UserId		|X-TrackingId     |X-ClientSessionId  |X-SubmitDateTime	  |X-UserRole	    |X-Mgwapp-Id		|Audit required  |Payload required   |page   |size  |Scenario Name|
|TC001_Medical group 	 						 				|70010000J58936      |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |Y   				 |1		|8		|OrganizationByAccountNumber|
#|TC002_Dental group		 					 					|700100001B084Y      |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		|8		|
#|TC003_Vision group			 				 					|70010000000A23    	 |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		|8		|
#|TC004_Pharmacy group       	 					  |70010000000A23      |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		|8		|
#|TC005_Medex group 			 				 					|70010000J58936      |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		|8		|
#|TC006_Co-bundled group						 			  |70010000J58936      |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|Y  			 |Y   				 |1		|8		|
#|TC007_Group with single account				  |70010000J58936      |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|Y  			 |Y   				 |1		|8		|
#|TC008_Group with multiple account				|70010000J58936      |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|Y  			 |Y   				 |1		|8		|
#|TC009_FEP group							 	 					|70010000J58936      |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|Y  			 |Y   				 |1		|8		|
#|TC010_Group with process type as GR			|70010000J58936      |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|Y  			 |Y   				 |1		|8		|
#|TC011_Group with process type as DP			|70010000J58936      |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|Y  			 |Y   				 |1		|8		|
#|TC012_Groups with active - true 				  |70010000J58936      |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|Y  			 |Y   				 |1		|8		|
#|TC013_Groups with active - false 				|70010000J58936      |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|Y  			 |Y   				 |1		|8		|


# 4 - Get Organization By GroupNumber Error Scenario
@Regression
Scenario Outline: Get Organization details By GroupNumber for error scenarios
Given Organization request with "<Test case description>","<groupNumber>","<page>","<size>" and headers "<X-ClientName>","<X-UserId>","<X-TrackingId>","<X-ClientSessionId>","<X-SubmitDateTime>","<X-UserRole>","<X-Mgwapp-Id>"
When user submits the GET API Organization request for "<Test case description>"
Then Organization response should be successful
And Organization response Errorcode is "<errorcode>"
And Organization response Errormessage is "<errormessage>"
And Organization audit validation against DB using "<Audit required>"
And Organization payload validation against DB using "<Payload required>"

Examples:
|Test case description            		     				 |groupNumber	 	   |errorcode    |errormessage        |X-ClientName    |X-UserId		|X-TrackingId     |X-ClientSessionId  	|X-SubmitDateTime	  |X-UserRole	    |X-Mgwapp-Id		|Audit required  |Payload required   |page   |size  |sc name|Resp code| 
#|TC014_Incorrect group number in request	 	  		 |PRV4000001A90V1  |errorcode    |errormessage        |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		 |8		|  
#|TC015_Group number null		                 		   |							   |errorcode    |errormessage        |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		 |8		| 
#|TC016_Group number less than 9 digits	     		   |70010000J5893    |errorcode    |errormessage        |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		 |8		| 
