package com.bcbsma.StepDefinitions;
//package stepDefinitions;
//
//
//
//import static io.restassured.RestAssured.given;
//
//import org.junit.Assert;
//import org.junit.runner.RunWith;
//
//import cucumber.api.Scenario;
//import cucumber.api.java.en.Given;
//import cucumber.api.java.en.Then;
//import cucumber.api.java.en.When;
//import cucumber.api.junit.Cucumber;
//import io.restassured.response.Response;
//import io.restassured.specification.RequestSpecification;
//import utilities.APIResource;
//import utilities.Utils;
//
//
//
//
//
//@RunWith(Cucumber.class)
//public class MemberInfoAPIStepDefinition extends Utils{
//	
//	RequestSpecification req;
//	public static Response resp;
//	Scenario scn;
//	ScnContext cntxt;
//	static int n=0;
//	int counter=0;
//	static int testCount=0;
//	
//	
//	public MemberInfoAPIStepDefinition(ScnContext cntxt)
//	{
//		this.cntxt = cntxt;
//		scn=cntxt.scn;
//		System.out.println(scn);
//	}
//
//	@Given("^Member request with Subscribernumber and memberId \"([^\"]*)\" , \"([^\"]*)\"$")
//	public void member_request_with_Subscribernumber_and_memberId(String arg1, String arg2) throws Throwable {
//	    // Write code here that turns the phrase above into concrete actions
//		String servicename="Member"; 
//		if(!arg1.isEmpty() && !arg2.isEmpty()) {
//			req = given().params("subscriberId", arg1, "memberId", arg2).spec(requestSpecification(servicename));
//		}
//		else if(arg1.isEmpty() && !arg2.isEmpty()) {
//			req = given().params("memberId", arg2).spec(requestSpecification(servicename));
//		}
//		else if(!arg1.isEmpty() && arg2.isEmpty()) {
//			req = given().params("subscriberId", arg1).spec(requestSpecification(servicename));
//		}
//		else {
//			req = given().spec(requestSpecification(servicename));
//		}
//	    testCount++;
//	}
//	
//	@Given("^Member request with firstname lastname birthdate pagination \"([^\"]*)\", \"([^\"]*)\", \"([^\"]*)\", \"([^\"]*)\", \"([^\"]*)\"$")
//	public void member_request_with_firstname_lastname_birthdate_pagination(String arg1, String arg2, String arg3, String arg4, String arg5) throws Throwable {
//	    // Write code here that turns the phrase above into concrete actions
//		String servicename="Member";
//		if(arg1.equalsIgnoreCase(null) && arg2!=null && arg3!=null) {
//			System.out.println("Inside wrong given");
//			if(!arg4.isEmpty() && !arg5.isEmpty()) {
//				req = given().params("firstName",arg1,"lastName",arg2,"birthdate",arg3,"page",arg4,"size",arg5).spec(requestSpecification(servicename));
//			}
//			else if(arg4.isEmpty() && !arg5.isEmpty()) {
//				req = given().params("firstName",arg1,"lastName",arg2,"birthdate",arg3,"size",arg5).spec(requestSpecification(servicename));
//			}
//			else if(!arg4.isEmpty() && arg5.isEmpty()) {
//				req = given().params("firstName",arg1,"lastName",arg2,"birthdate",arg3,"page",arg4).spec(requestSpecification(servicename));
//			}
//			else {
//				req = given().params("firstName",arg1,"lastName",arg2,"birthdate",arg3).spec(requestSpecification(servicename));
//			}
//		}
//		
//		else if(arg1.isEmpty() || arg2.isEmpty() || arg3.isEmpty()) {
//			if(!arg1.isEmpty() && !arg2.isEmpty()) {
//				System.out.println("Inside given");
//				req = given().params("firstName",arg1,"lastName",arg2).spec(requestSpecification(servicename));
//				counter++;
//			}
//			else if(!arg1.isEmpty() && !arg3.isEmpty()) {
//				System.out.println("Inside given");
//				req = given().params("firstName",arg1,"lastName",arg3).spec(requestSpecification(servicename));
//				counter++;
//			}
//			else if(!arg2.isEmpty() && !arg3.isEmpty()) {
//				System.out.println("Inside given");
//				req = given().params("lastName",arg2,"birthdate",arg3).spec(requestSpecification(servicename));
//				counter++;
//			}
//			else {
//				req = given().spec(requestSpecification(servicename));
//				counter++;
//			}
//		}
//		System.out.println("Counter at given :"+counter);
//		testCount++;
//	}
//
//	@When("^user submits the GET API request for \"([^\"]*)\"$")
//	public void user_submits_the_GET_API_request_for(String arg1) throws Throwable {
//	    // Write code here that turns the phrase above into concrete actions
//		System.out.println("Counter at when :"+counter);
//		if(arg1.contains("subscribernumber")||arg1.contains("memberID")) {
//			APIResource resource = APIResource.valueOf("MemberSubscriberIdAndMemberAPI");
//			resp = req.when().get(resource.getResource()).then().spec(responseSpecification()).log().all().extract().response();
//	 		String filename = cntxt.scn.getName()+"_TC"+testCount;
//			writeRespToJsonFile (resp,filename);
//		}
//		
//		else if(arg1.contains("firstname") || arg1.contains("DOB") || arg1.contains("lastname")){
//			APIResource resource = APIResource.valueOf("MemberNameAndBirthdateAPI");
//			if(counter==0) {
//				resp = req.when().get(resource.getResource()).then().spec(responseSpecification()).log().all().extract().response();
//			}
//			else {
//				resp = req.when().get(resource.getResource()).then().spec(responseSpecification1()).log().all().extract().response();
//				
//			}
//	 		String filename = cntxt.scn.getName()+"_TC"+testCount;
//			writeRespToJsonFile (resp,filename);
//		}
//	}
//	
//	
//
////API Working Check
//	@Then("^member response should be successful$")
//	public void member_response_should_be_successful() throws Throwable {
//	    // Write code here that turns the phrase above into concrete actions
//		Assert.assertEquals(resp.getStatusCode(),200);
//	}
////API Working check for bad response code returning URLs
//	@Then("^member response should be successful with \"([^\"]*)\"$")
//	public void member_response_should_be_successful_with(String arg1) throws Throwable {
//	    // Write code here that turns the phrase above into concrete action
//			Assert.assertEquals(resp.getStatusCode(),arg1);		
//	}
//
////API Response Status Check
//	@Then("^status errorCode should be \"([^\"]*)\"$")
//	public void status_errorCode_should_be(String arg1) throws Throwable {
//	    // Write code here that turns the phrase above into concrete actions
//		Assert.assertEquals(arg1,getJsonPath(resp,"status.errorCode"));
//	}
//
////Response error code check
//	@Then("^error code should be \"([^\"]*)\"$")
//	public void error_code_should_be(String arg1) throws Throwable {
//	    // Write code here that turns the phrase above into concrete actions
//		Assert.assertEquals(arg1,getJsonPath(resp,"status.errorCode"));
//	}
//
////Response body not null check
//	@Then("^response body should contain member details$")
//	public void response_body_should_contain_member_details() throws Throwable {
//	    // Write code here that turns the phrase above into concrete action	    	
//	    	Assert.assertNotNull("Response body contains member information", resp.path("members"));
//	}
//}