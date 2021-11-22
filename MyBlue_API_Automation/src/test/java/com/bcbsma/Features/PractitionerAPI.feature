Feature: Practitioner

#API Description: Practitioner Information API

# 1 - Get Practitioner By ProviderNumber Success Scenario with validation against source
@Regression @tst
Scenario Outline: Get Practitioner By ProviderNumber Detailed Success response Validation
Given Practitioner request with "<Scenario Name>","<providerNumber>","<page>","<size>" and headers "<X-ClientName>","<X-UserId>","<X-TrackingId>","<X-ClientSessionId>","<X-SubmitDateTime>","<X-UserRole>","<X-Mgwapp-Id>"
When user submits the GET API practitioner request for "<Scenario Name>","<Test case description>"
Then practitioner response should be successful
And practitioner response status errorCode should be "0"
And practitioner response fields validation against DB
And practitioner audit validation against DB using "<Audit required>"
And practitioner payload validation against DB using "<Payload required>"

Examples:
|Test case description            		         |providerNumber   |X-ClientName    |X-UserId		|X-TrackingId     |X-ClientSessionId  	|X-SubmitDateTime	  |X-UserRole	    |X-Mgwapp-Id		|Audit required  |Payload required   |page  |size   |Scenario Name				 |
|TC001_By ProviderNumber_Valid ProviderNumber	 |70010000J58936   |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|Y 				 |Y   				 |1		|8		|PractitionerByProviderNumber|
|TC002_By ProviderNumber_BE Number as null		 |700100001B084Y   |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		|8		|PractitionerByProviderNumber|
|TC003_By ProviderNumber_Multiple BE Number		 |70010000000A23   |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		|8		|PractitionerByProviderNumber|
|TC004_By ProviderNumber_NPI as null       	 	 |70010000000A23   |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		|8		|PractitionerByProviderNumber|
|TC005_By ProviderNumber_Page No greater than 0  |70010000J58936   |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		|8		|PractitionerByProviderNumber|
|TC006_By ProviderNumber_All valid Headers		 |70010000J58936   |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|Y  			 |Y   				 |1		|8		|PractitionerByProviderNumber|
|TC007_By ProviderNumber_Mandatory Headers		 |70010000J58936   |ClientName1     |		 		|TrackingId1      |					  	|SubmitDateTime1 	  |			 	    |			 		|Y  			 |Y   				 |1		|8		| 						PractitionerByProviderNumber	 |


# 2 - Get Practitioner By ProviderNumber Error Scenario validation with Null and Invalid parameters
@Regression 
Scenario Outline: Get Practitioner By ProviderNumber for error scenarios 
Given Practitioner request with "<Scenario Name>","<providerNumber>","<page>","<size>" and headers "<X-ClientName>","<X-UserId>","<X-TrackingId>","<X-ClientSessionId>","<X-SubmitDateTime>","<X-UserRole>","<X-Mgwapp-Id>"
When user submits the GET API practitioner request for "<Scenario Name>","<Test case description>"
Then practitioner response should be successful with "<Response code>"
And practitioner response status errorCode should be "<errorcode>"
And practitioner response Errormessage is "<errormessage>"
And practitioner audit validation against DB using "<Audit required>"
And practitioner payload validation against DB using "<Payload required>"

Examples:
|Test case description            		     		 			|providerNumber 	  |errorcode    |errormessage       							|X-ClientName    |X-UserId		|X-TrackingId     |X-ClientSessionId  	|X-SubmitDateTime	  |X-UserRole	    |X-Mgwapp-Id		|Audit required  |Payload required   |page   |size  |Scenario Name				 |Response code | 
|TC008_By ProviderNumber_Invalid ProviderNumber	 				|PRV4000001A90V1      |30010    	|No data found       				            |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		 |8		|PractitionerByProviderNumber|404	|  
|TC009_By ProviderNumber_Null ProviderNumber		 			|					  |30010        |providerNumber can not be empty or null        |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		 |8		|PractitionerByProviderNumber|400	|
|TC010_By ProviderNumber_ProviderNumber greater than 14 digits	|70010000J5893 	      |30010    	|No data found       							|ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		 |8		|PractitionerByProviderNumber|404	|
|TC011_By ProviderNumber_ProviderNumber greater than 14 digits	|70010000J589361	  |30010    	|No data found       							|ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		 |8		|PractitionerByProviderNumber|404	|
|TC012_By ProviderNumber_All valid Headers		  	 			|PRV4000001A90V1      |30010    	|No data found       				            |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|Y  			 |Y   				 |1		 |8		|PractitionerByProviderNumber|404	|
|TC013_By ProviderNumber_Mandatory Headers		 				|PRV4000001A90V1      |30010    	|No data found         							|ClientName1     |		 		|TrackingId1      |					  	|SubmitDateTime1 	  |			 	    |			 		|Y  			 |Y   				 |1		 |8		|PractitionerByProviderNumber|404	|
|TC014_By ProviderNumber_X-ClientName as Null					|PRV4000001A90V1      |10020    	|X-Clientname is not available in Header        |			     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N  			 |N   				 |1		 |8		|PractitionerByProviderNumber|400	|
|TC015_By ProviderNumber_X-TrackingId as Null					|PRV4000001A90V1      |10020    	|X-TrackingId is not available in Header.		|ClientName1     |UserId1 		|                 |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N  			 |N   				 |1		 |8		|PractitionerByProviderNumber|400	|
|TC016_By ProviderNumber_X-Submitdatetime as Null				|PRV4000001A90V1      |10020    	|X-Submitdatetime is not available in Header.	|ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|               	  |UserRole1 	    |Mgwapp-Id1 		|N  			 |N   				 |1		 |8		|PractitionerByProviderNumber|400	|



# 3 - Get Practitioner By City Success Scenario with validation against source
@Regression 
Scenario Outline: Get Practitioner By City Detailed Success response Validation
Given Practitioner request with "<Scenario Name>","<city>","<page>","<size>" and headers "<X-ClientName>","<X-UserId>","<X-TrackingId>","<X-ClientSessionId>","<X-SubmitDateTime>","<X-UserRole>","<X-Mgwapp-Id>"
When user submits the GET API practitioner request for "<Scenario Name>","<Test case description>"
Then practitioner response should be successful
And practitioner response status errorCode should be "0"
And practitioner response fields validation against DB
And practitioner audit validation against DB using "<Audit required>"
And practitioner payload validation against DB using "<Payload required>"

Examples:
|Test case description        		    		     |city 	 	   |X-ClientName    |X-UserId		|X-TrackingId     |X-ClientSessionId  	|X-SubmitDateTime	  |X-UserRole	    |X-Mgwapp-Id		|Audit required  |Payload required   |page   |size  |Scenario Name	   |
|TC017_By City_City as Valid_Multiple Results    	 |WILBRAHAM	   |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		 |8		|PractitionerByCity|
|TC018_By City_City in states other than MA 		 |WESTERVILLE  |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		 |8		|PractitionerByCity|
|TC019_By City_page number and size not provided 	 |ARLINGTON	   |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |		 |		|PractitionerByCity|
|TC020_By City_All valid Headers		 			 |ARLINGTON	   |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|Y  			 |Y   				 |1		 |8		|PractitionerByCity|
|TC021_By City_Mandatory Headers		 			 |ARLINGTON	   |ClientName1     |		 		|TrackingId1      |					  	|SubmitDateTime1 	  |			 	    |			 		|Y  			 |Y   				 |1		 |8		|PractitionerByCity|



# 4 - Get Practitioner By City Error Scenario validation with Null and Invalid parameters
@Regression 
Scenario Outline: Get Practitioner By City for error scenarios 
Given Practitioner request with "<Scenario Name>","<city>","<page>","<size>" and headers "<X-ClientName>","<X-UserId>","<X-TrackingId>","<X-ClientSessionId>","<X-SubmitDateTime>","<X-UserRole>","<X-Mgwapp-Id>"
When user submits the GET API practitioner request for "<Scenario Name>","<Test case description>"
Then practitioner response should be successful with "<Response code>"
And practitioner response status errorCode should be "<errorcode>"
And practitioner response status errorCode should be "<errorcode>"
And practitioner audit validation against DB using "<Audit required>"
And practitioner payload validation against DB using "<Payload required>"

Examples:
|Test case description            		     	 		|city			 	  |errorcode    |errormessage        							|X-ClientName    |X-UserId		|X-TrackingId     |X-ClientSessionId  	|X-SubmitDateTime	  |X-UserRole	    |X-Mgwapp-Id		|Audit required  |Payload required   |page   |size  |Scenario Name	   |Response code	| 
|TC022_By City_Not matching any records	 		 		|GAR	    		  |30010	    |No data found       							|ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		 |8		|PractitionerByCity|404	|
|TC023_By City_City as Null		 			     		|		    		  |30010        |city can not be empty or null        			|ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		 |8		|PractitionerByCity|400	|
|TC024_By City_City parameter not provided 	     		|		    		  |30010        |city can not be empty or null        			|ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		 |8		|PractitionerByCity-WithoutParams|400	|
|TC025_By City_City as Invalid				     		|@ARLANDS    		  |30010	    |No data found       							|ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N  			 |N   				 |1		 |8		|PractitionerByCity|404	|
|TC026_By City_Size and Page greater than totalElements |ARLINGTON    		  |0		    |			        							|ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |300	 |300	|PractitionerByCity|200	|
|TC027_By City_All valid Headers	      	 	 		|GAR	    		  |30010	    |No data found       							|ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|Y 				 |Y   				 |1		 |8		|PractitionerByCity|404	|
|TC028_By City_Mandatory Headers				 	    |GAR	    		  |30010	    |No data found       							|ClientName1     |		 		|TrackingId1      |					  	|SubmitDateTime1 	  |			 	    |			 		|Y  			 |Y   				 |1		 |8		|PractitionerByCity|404	|
|TC029_By City_X-ClientName as Null		 		 		|GAR	    		  |10020	    |X-Clientname is not available in Header       	|			     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N  			 |N   				 |1		 |8		|PractitionerByCity|400	|
|TC030_By City_X-TrackingId as Null		 		 		|GAR	    		  |10020	    |X-TrackingId is not available in Header		|ClientName1     |UserId1 		|			      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N  			 |N   				 |1		 |8		|PractitionerByCity|400	|
|TC031_By City_X-Submitdatetime as Null	 		 		|GAR	    		  |10020	    |X-Submitdatetime is not available in Header.   |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|				 	  |UserRole1 	    |Mgwapp-Id1 		|N  			 |N   				 |1		 |8		|PractitionerByCity|400	|




# 5 - Get Practitioner By FamilyName Success Scenario with validation against source
@Regression 
Scenario Outline: Get Practitioner By FamilyName Detailed Success response Validation
Given Practitioner request with "<Scenario Name>","<familyName>","<page>","<size>" and headers "<X-ClientName>","<X-UserId>","<X-TrackingId>","<X-ClientSessionId>","<X-SubmitDateTime>","<X-UserRole>","<X-Mgwapp-Id>"
When user submits the GET API practitioner request for "<Scenario Name>","<Test case description>"
Then practitioner response should be successful
And practitioner response status errorCode should be "0"
And practitioner response fields validation against DB
#And practitioner audit validation against DB using "<Audit required>"
#And practitioner payload validation against DB using "<Payload required>"

Examples:
|Test case description            		            |familyName    |X-ClientName    |X-UserId		|X-TrackingId     |X-ClientSessionId  	|X-SubmitDateTime	  |X-UserRole	    |X-Mgwapp-Id		|Audit required  |Payload required   |page   |size  |Scenario Name			 |
|TC032_By FamilyName_FamilyName as Valid			|LYNCH	   	   |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		 |8		|PractitionerByFamilyName|
|TC033_By FamilyName_Valid Size and Page number     |JOHN		   |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |2		 |8		|PractitionerByFamilyName|
|TC034_By FamilyName_All valid Headers		 	    |LYNCH	       |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|Y  			 |Y   				 |1		 |8		|PractitionerByFamilyName|
|TC035_By FamilyName_Mandatory Headers		 	    |LYNCH	   	   |ClientName1     |		 		|TrackingId1      |					  	|SubmitDateTime1 	  |			 	    |			 		|Y  			 |Y   				 |1		 |8		|PractitionerByFamilyName|



# 6 - Get Practitioner By FamilyName Error Scenario validation with Null and Invalid parameters
@Regression 
Scenario Outline: Get Practitioner By FamilyName for error scenarios 
Given Practitioner request with "<Scenario Name>","<familyName>","<page>","<size>" and headers "<X-ClientName>","<X-UserId>","<X-TrackingId>","<X-ClientSessionId>","<X-SubmitDateTime>","<X-UserRole>","<X-Mgwapp-Id>"
When user submits the GET API practitioner request for "<Scenario Name>","<Test case description>"
Then practitioner response should be successful with "<Response code>"
And practitioner response status errorCode should be "<errorcode>"
And practitioner response Errormessage is "<errormessage>"
And practitioner audit validation against DB using "<Audit required>"
And practitioner payload validation against DB using "<Payload required>"

Examples:
|Test case description            		     				|familyName	 	      |errorcode    |errormessage        					     |X-ClientName    |X-UserId		|X-TrackingId     |X-ClientSessionId  	|X-SubmitDateTime	  |X-UserRole	    |X-Mgwapp-Id		|Audit required  |Payload required   |page   |size  |Scenario Name			 |Response code	| 
|TC036_By FamilyName_Not matching any records	 			|GARLANDS    		  |30010	    |No data found        					     |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1	  	 |8		|PractitionerByFamilyName|404	|  
|TC037_By FamilyName_FamilyName as Null		 	 			|		    		  |30010    	|familyName can not be empty or null	 	 |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1	  	 |8		|PractitionerByFamilyName|400	|
|TC038_By FamilyName_Size and Page greaterthan totalElements|JOHN		   		  |0		    |		        						 	 |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |100  	 |100	|PractitionerByFamilyName|200	|
|TC039_By FamilyName_All valid Headers	         			|GARLANDS	    	  |30010	    |No data found        					     |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|Y 				 |Y   				 |1	  	 |8		|PractitionerByFamilyName|404	|
|TC040_By FamilyName_Mandatory Headers		     		    |GARLANDS		   	  |30010	    |No data found        					     |ClientName1     |		 		|TrackingId1      |					  	|SubmitDateTime1 	  |			 	    |			 		|Y  			 |Y   				 |1		 |8		|PractitionerByFamilyName|404	|
|TC041_By FamilyName_X-ClientName as Null				 	|GARLANDS	   		  |10020        |X-Clientname is not available in Header	 |   			  |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N  			 |N   				 |1	  	 |8		|PractitionerByFamilyName|400	|
|TC042_By FamilyName_X-TrackingId as Null				 	|GARLANDS		   	  |10020	    |X-TrackingId is not available in Header.	 |ClientName1     |UserId1 		|		      	  |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N  			 |N   				 |1	  	 |8		|PractitionerByFamilyName|400	|
|TC043_By FamilyName_X-Submitdatetime as Null			 	|GARLANDS	   		  |10020	    |X-Submitdatetime is not available in Header.|ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|		 	  		  |UserRole1 	    |Mgwapp-Id1 		|N  			 |N   				 |1	  	 |8		|PractitionerByFamilyName|400	|




# 7 - Get Practitioner By Name Success Scenario with validation against source
 @Regression 
Scenario Outline: Get Practitioner By Name Detailed Success response Validation
Given Practitioner request with "<Scenario Name>","<lastName>","<firstName>","<page>","<size>" and headers "<X-ClientName>","<X-UserId>","<X-TrackingId>","<X-ClientSessionId>","<X-SubmitDateTime>","<X-UserRole>","<X-Mgwapp-Id>"
When user submits the GET API practitioner request for "<Scenario Name>","<Test case description>"
Then practitioner response should be successful
And practitioner response status errorCode should be "0"
And practitioner response fields validation against DB
And practitioner audit validation against DB using "<Audit required>"
And practitioner payload validation against DB using "<Payload required>"

Examples:
|Test case description            		      		  |lastName      |firstName         |X-ClientName    |X-UserId		|X-TrackingId     |X-ClientSessionId  	|X-SubmitDateTime	  |X-UserRole	    |X-Mgwapp-Id		|Audit required  |Payload required   |page   |size  |Scenario Name	   |
|TC044_By Last & First name_Valid_ Single result 	  |KRZYZEWSKI 	 |PATRICK		    |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|Y 				 |Y   				 |1		 |8		|PractitionerByName|
|TC045_By Last & First name_Valid_ Multiple results   |LYNCH 		 |KRISTIN		    |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		 |8		|PractitionerByName|
|TC046_By Last & First name_Given Size 10 and Page 2  |LYNCH 		 |KRISTIN		    |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |2		 |10	|PractitionerByName|
|TC047_By Last & First name_All valid Headers		  |LYNCH 		 |KRISTIN		    |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|Y  			 |Y   				 |1		 |8		|PractitionerByName|
|TC048_By Last & First name_Mandatory Headers		  |LYNCH 		 |KRISTIN		    |ClientName1     |		 		|TrackingId1      |					  	|SubmitDateTime1 	  |			 	    |			 		|Y  			 |Y   				 |1		 |8		|PractitionerByName|



# 8 - Get Practitioner By Name Error Scenario validation with Null and Invalid parameters
@Regression 
Scenario Outline: Get Practitioner By Name for error scenarios 
Given Practitioner request with "<Scenario Name>","<lastName>","<firstName>","<page>","<size>" and headers "<X-ClientName>","<X-UserId>","<X-TrackingId>","<X-ClientSessionId>","<X-SubmitDateTime>","<X-UserRole>","<X-Mgwapp-Id>"
When user submits the GET API practitioner request for "<Scenario Name>","<Test case description>"
Then practitioner response should be successful with "<Response code>"
And practitioner response status errorCode should be "<errorcode>"
And practitioner response Errormessage is "<errormessage>"
And practitioner audit validation against DB using "<Audit required>"
And practitioner payload validation against DB using "<Payload required>"

Examples:
|Test case description            		         	 			|lastName       	 |firstName         |errorcode    |errormessage        									  |X-ClientName    |X-UserId		|X-TrackingId     |X-ClientSessionId  	|X-SubmitDateTime	  |X-UserRole	    |X-Mgwapp-Id		|Audit required  |Payload required   |page   |size  |Scenario Name	   |Response code	| 
|TC049_By Last & First name_First Name as null	     			|LYNCH       	     |		            |30010	      |firstName and lastName can not be empty or null        |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		 |8		|PractitionerByName|400 	| 
|TC050_By Last & First name_Last Name as null		    		|			       	 |KRISTIN           |30010    	  |firstName and lastName can not be empty or null        |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		 |8		|PractitionerByName|400 	|
|TC051_By Last & First name_parameter not provided      		|      	 		 	 |           |30010	      |firstName and lastName can not be empty or null 		  |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |100  	 |100	|PractitionerByName-WithoutParams|400 	|
|TC052_By Last & First name_invalid combination 	    		|ADBNGHAS       	 |THANHS         	|30010        |No data found        								  |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N  			 |N   				 |1		 |8		|PractitionerByName|404 	|
|TC053_By Last & First name_Page greater than available pages   |LYNCH 		         |KRISTIN		    |0		      |				        								  |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |100	 |800	|PractitionerByName|200 	|
|TC054_By Last & First name_All valid Headers     				|ADBNGHAS       	 |THANHS         	|30010        |No data found        								  |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|Y 				 |Y   				 |1		 |8		|PractitionerByName|404 	|
|TC055_By Last & First name_Mandatory Headers	    			|ADBNGHAS       	 |THANHS         	|30010        |No data found        								  |ClientName1     |		 		|TrackingId1      |					  	|SubmitDateTime1 	  |			 	    |			 		|Y  			 |Y   				 |1		 |8		|PractitionerByName|404 	|
|TC056_By Last & First name_X-ClientName as Null				|ADBNGHAS       	 |THANHS         	|10020        |X-Clientname is not available in Header  			  |		           |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N  			 |N   				 |1		 |8		|PractitionerByName|400 	|
|TC057_By Last & First name_X-TrackingId as Null				|ADBNGHAS       	 |THANHS         	|10020        |X-TrackingId is not available in Header.     		  |ClientName1     |UserId1 		|			      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N  			 |N   				 |1		 |8		|PractitionerByName|400 	|
|TC058_By Last & First name_X-Submitdate as Null				|ADBNGHAS       	 |THANHS         	|10020        |X-Submitdatetime is not available in Header.     	  |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|					  |UserRole1 	    |Mgwapp-Id1 		|N  			 |N   				 |1		 |8		|PractitionerByName|400 	|




# 9 - Get Practitioner By NPI Success Scenario with validation against source
@Regression
Scenario Outline: Get Practitioner By NPI Detailed Success response Validation
Given Practitioner request with "<Scenario Name>","<nationalProviderIdentifier>","<page>","<size>" and headers "<X-ClientName>","<X-UserId>","<X-TrackingId>","<X-ClientSessionId>","<X-SubmitDateTime>","<X-UserRole>","<X-Mgwapp-Id>"
When user submits the GET API practitioner request for "<Scenario Name>","<Test case description>"
Then practitioner response should be successful
And practitioner response status errorCode should be "0"
And practitioner response fields validation against DB
And practitioner audit validation against DB using "<Audit required>"
And practitioner payload validation against DB using "<Payload required>"

Examples:
|Test case description            		      		|nationalProviderIdentifier|X-ClientName    |X-UserId		|X-TrackingId     |X-ClientSessionId  	|X-SubmitDateTime	  |X-UserRole	    |X-Mgwapp-Id		|Audit required  |Payload required   |page  |size  |Scenario Name     |
|TC059_By NPI_Valid NPI			  		 	  		|1871601526	   	  	   	   |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1 	|8	   |PractitionerByNPI|
|TC060_By NPI_Given Page number as 1 and size as 10 |1871601526	   	 	   	   |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1 	|10	   |PractitionerByNPI|
|TC061_By NPI_All valid Headers		 	  	 		|1588602320	     	   	   |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|Y  			 |Y   				 |1 	|8	   |PractitionerByNPI|
|TC062_By NPI_Mandatory Headers		 	  	 		|1588602320	   	 	       |ClientName1     |		 		|TrackingId1      |					  	|SubmitDateTime1 	  |			 	    |			 		|Y  			 |Y   				 |1		|8	   |PractitionerByNPI|


# 10 - Get Practitioner By NPI Error Scenario validation with Null and Invalid parameters
@Regression 
Scenario Outline: Get Practitioner By FamilyName for error scenarios 
Given Practitioner request with "<Scenario Name>","<nationalProviderIdentifier>","<page>","<size>" and headers "<X-ClientName>","<X-UserId>","<X-TrackingId>","<X-ClientSessionId>","<X-SubmitDateTime>","<X-UserRole>","<X-Mgwapp-Id>"
When user submits the GET API practitioner request for "<Scenario Name>","<Test case description>"
Then practitioner response should be successful with "<Response code>"
And practitioner response status errorCode should be "<errorcode>"
And practitioner response Errormessage is "<errormessage>"
And practitioner audit validation against DB using "<Audit required>"
And practitioner payload validation against DB using "<Payload required>"

Examples:
|Test case description            		     	 	|nationalProviderIdentifier |errorcode    |errormessage        							|X-ClientName    |X-UserId		|X-TrackingId     |X-ClientSessionId  	|X-SubmitDateTime	  |X-UserRole	    |X-Mgwapp-Id		|Audit required  |Payload required   |page   |size  |Scenario Name	  |Response code	|
|TC063_By NPI_NPI not in DB 	 	 			 	|158860232    		  		|30010    	  |No data found      							|ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		 |8		|PractitionerByNPI|404	 	|
|TC064_By NPI_Page value greater than totalElements	|1871601526    	  		 	|0    		  |        			   							|ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |2		 |8		|PractitionerByNPI|200	 	|
|TC065_By NPI_All valid Headers	         			|158860232    		 	    |30010    	  |No data found       							|ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|Y 				 |Y   				 |1		 |8		|PractitionerByNPI|404	 	|
|TC066_By NPI_Mandatory Headers		    		 	|158860232    		  	 	|30010    	  |No data found       							|ClientName1     |		 		|TrackingId1      |					  	|SubmitDateTime1 	  |			 	    |			 		|Y  			 |Y   				 |1		 |8		|PractitionerByNPI|404	 	|
|TC067_By NPI_X-ClientName as Null		 		 	|158860232    		  		|10020        |X-Clientname is not available in Header  	|			     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N  			 |N   				 |1		 |8		|PractitionerByNPI|400	 	|
|TC068_By NPI_X-TrackingId as Null		 		 	|158860232     	  		 	|10020	   	  |X-TrackingId is not available in Header.		|ClientName1     |UserId1 		|				  |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N  			 |N   				 |1		 |8		|PractitionerByNPI|400	 	|
|TC069_By NPI_X-Submitdatetime as Null	 		 	|158860232    		  		|10020	      |X-Submitdatetime is not available in Header. |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|				 	  |UserRole1 	    |Mgwapp-Id1 		|N  			 |N   				 |1		 |8		|PractitionerByNPI|400	 	|



# 11 - Get Practitioner By Postal code Success Scenario with validation against source
@Regression 
Scenario Outline: Get Practitioner By Postal code Detailed Success response Validation
Given Practitioner request with "<Scenario Name>","<postalCode>","<page>","<size>" and headers "<X-ClientName>","<X-UserId>","<X-TrackingId>","<X-ClientSessionId>","<X-SubmitDateTime>","<X-UserRole>","<X-Mgwapp-Id>"
When user submits the GET API practitioner request for "<Scenario Name>","<Test case description>"
Then practitioner response should be successful
And practitioner response status errorCode should be "0"
And practitioner response fields validation against DB
#And practitioner audit validation against DB using "<Audit required>"
#And practitioner payload validation against DB using "<Payload required>"

Examples:
|Testcase description            		      	  |postalCode		 |X-ClientName    |X-UserId		|X-TrackingId     |X-ClientSessionId  	|X-SubmitDateTime	  |X-UserRole	    |X-Mgwapp-Id		|Audit required  |Payload required   |page   |size  |Scenario Name			 |
|TC070_By Postal code_Valid Postal Code		  	  |01095	   	  	 |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		 |8		|PractitionerByPostalCode|
|TC071_By Postal code_Valid Page and Default Size |01095   	 	   	 |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		 |		|PractitionerByPostalCode|
|TC072_By Postal code_All valid Headers		 	  |01095	         |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|Y  			 |Y   				 |1		 |8		|PractitionerByPostalCode|
|TC073_By Postal code_Mandatory Headers		 	  |01095   	 	     |ClientName1     |		 		|TrackingId1      |					  	|SubmitDateTime1 	  |			 	    |			 		|Y  			 |Y   				 |1		 |8		|PractitionerByPostalCode|



# 12 - Get Practitioner By Postal code Error Scenario validation with Null and Invalid parameters
@Regression 
Scenario Outline: Get Practitioner By Postal code for error scenarios 
Given Practitioner request with "<Scenario Name>","<postalCode>","<page>","<size>" and headers "<X-ClientName>","<X-UserId>","<X-TrackingId>","<X-ClientSessionId>","<X-SubmitDateTime>","<X-UserRole>","<X-Mgwapp-Id>"
When user submits the GET API practitioner request for "<Scenario Name>","<Test case description>"
Then practitioner response should be successful with "<Response code>"
And practitioner response status errorCode should be "<errorcode>"
And practitioner response Errormessage is "<errormessage>"
And practitioner audit validation against DB using "<Audit required>"
And practitioner payload validation against DB using "<Payload required>"

Examples:
|Test case description            		   		|postalCode	  |errorcode    |errormessage        							|X-ClientName    |X-UserId		|X-TrackingId     |X-ClientSessionId  	|X-SubmitDateTime	  |X-UserRole	    |X-Mgwapp-Id		|Audit required  |Payload required   |page   |size  |Scenario Name			 |Response code	| 
|TC074_By Postal code_Postal code as null	    |	    	  |30010    	|postalCode can not be empty or null			|ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		 |8		|PractitionerByPostalCode|400	 	| 
|TC075_By Postal code_Postal code as invalid    |@5049    	  |30010    	|No data found        							|ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N 				 |N   				 |1		 |8		|PractitionerByPostalCode|404	 	|
|TC076_By Postal code_All valid Headers	       	|@5049    	  |30010    	|No data found        							|ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|Y 				 |Y   				 |1		 |8		|PractitionerByPostalCode|404	 	|
|TC077_By Postal code_Mandatory Headers		   	|@5049    	  |30010    	|No data found       							|ClientName1     |		 		|TrackingId1      |					  	|SubmitDateTime1 	  |			 	    |			 		|Y  			 |Y   				 |1		 |8		|PractitionerByPostalCode|404	 	|
|TC078_By Postal code_X-ClientName as Null   	|@5049    	  |10020        |X-Clientname is not available in Header  		|			     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N  			 |N   				 |1		 |8		|PractitionerByPostalCode|400	 	|
|TC079_By Postal code_X-TrackingId as Null	    |@5049    	  |10020    	|X-TrackingId is not available in Header.		|ClientName1     |UserId1 		|			      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|N  			 |N   				 |1		 |8		|PractitionerByPostalCode|400	 	|
|TC080_By Postal code_X-Submitdatetime as Null  |@5049    	  |10020	    |X-Submitdatetime is not available in Header.   |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|				 	  |UserRole1 	    |Mgwapp-Id1 		|N  			 |N   				 |1		 |8		|PractitionerByPostalCode|400	 	|




# 13 - Get Practitioner By Value Field Validation against source
@Regression
Scenario Outline: Get Practitioner By Value Field Validation
Given Practitioner request with "<Scenario Name>","<providerNumber>","<page>","<size>" and headers "<X-ClientName>","<X-UserId>","<X-TrackingId>","<X-ClientSessionId>","<X-SubmitDateTime>","<X-UserRole>","<X-Mgwapp-Id>"
When user submits the GET API practitioner request for "<Scenario Name>","<Test case description>"
Then practitioner response should be successful
And practitioner response status errorCode should be "0"
And practitioner response fields validation against DB

Examples:
|Test case description            		      						|providerNumber 		 |X-ClientName    |X-UserId		|X-TrackingId     |X-ClientSessionId  	|X-SubmitDateTime	  |X-UserRole	    |X-Mgwapp-Id		|page   |size  	|Scenario Name			     |
|TC081_By ProviderNumber_Field Validation_PHONE		  	 		    |70010000J58862 	  	 |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|1		|1		|PractitionerByProviderNumber|
|TC082_By ProviderNumber_Field Validation_EMAIL   				    |70010000W01950 	  	 |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|1		|1		|PractitionerByProviderNumber|
|TC083_By ProviderNumber_Field Validation_MIDDLE_INITIAL		 	|70010000A21436 	  	 |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|1		|1		|PractitionerByProviderNumber|
|TC084_By ProviderNumber_Field Validation_TITLE		 	  		    |70010000AP7321 	  	 |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|1		|1		|PractitionerByProviderNumber|
|TC085_By ProviderNumber_Field Validation_PRV_NAME_SUFFIX  			|70010000Y36648 	  	 |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|1		|1		|PractitionerByProviderNumber|
|TC086_By ProviderNumber_Field Validation_LANGUAGE_SPOKEN 1 to 5	|70010000J58862 	  	 |ClientName1     |UserId1 		|TrackingId1      |ClientSessionId1  	|SubmitDateTime1 	  |UserRole1 	    |Mgwapp-Id1 		|1		|1		|PractitionerByProviderNumber|



