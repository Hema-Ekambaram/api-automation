/*package com.bcbsma.StepDefinitions;



import static io.restassured.RestAssured.given;

import java.io.File;
import java.util.List;
import java.util.Map;

import org.junit.Assert;
import org.junit.runner.RunWith;

import com.bcbsma.Actions.PractitionerValidation;
import com.bcbsma.Objects.Practitioner;
import com.bcbsma.Utilities.APIResource;
import com.bcbsma.Utilities.Utils;
import com.jayway.jsonpath.DocumentContext;

import cucumber.api.java.en.Given;
import cucumber.api.java.en.Then;
import cucumber.api.java.en.When;
import cucumber.api.junit.Cucumber;
import io.restassured.response.Response;
import io.restassured.specification.RequestSpecification;





@RunWith(Cucumber.class)
public class PractitionerStepDefinition extends Utils{
	
	RequestSpecification req;
	public static Response resp; 
	String filename;
	
	
	String serviceName="Practitioner";
	String scenarioName,paramValue,paramValue1;
	
	//Implementing Given statement from the feature file
	@Given("^Practitioner request with \"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\" and headers \"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\"$")
	public void practitioner_request_with_and_headers(String scenarioName, String parameter1, String page, String size, String clientName, String userId, String trackingId, String clientSessionId, String submitDateTime, String userRole, String mgwAppId) throws Throwable 
	{
		paramValue=parameter1;
		//Header created and stored in map
		Map<String, String> headers1 = header(clientName,userId,trackingId,clientSessionId,submitDateTime,userRole,mgwAppId);
		//Request creation
		if(scenarioName.equalsIgnoreCase("PractitionerByProviderNumber")) {
			//System.out.println("Inside given");
			req = given().headers(headers1).params("providerNumber", paramValue, "page", page,"size", size).spec(requestSpecification(serviceName));
		}
		else if(scenarioName.equalsIgnoreCase("PractitionerByCity")) {
			req = given().headers(headers1).params("city", paramValue, "page", page,"size", size).spec(requestSpecification(serviceName));
			 
		}
		else if(scenarioName.equalsIgnoreCase("PractitionerByFamilyName")) {
			req = given().headers(headers1).params("familyName", paramValue, "page", page,"size", size).spec(requestSpecification(serviceName));
			
		}
		else if(scenarioName.equalsIgnoreCase("PractitionerByNPI")) {			
			req = given().headers(headers1).spec(requestSpecification(serviceName)).basePath(paramValue).params("page", page,"size", size);        
			 
		}
		else if(scenarioName.equalsIgnoreCase("PractitionerByPostalCode")) {
			req = given().headers(headers1).params("postalCode", paramValue, "page", page,"size", size).spec(requestSpecification(serviceName));
			
		}		
		else if(scenarioName.toLowerCase().contains("withoutparams")) {			
			req = given().headers(headers1).spec(requestSpecification(serviceName)).basePath(paramValue);        
		
		}
	}
	
	
	@Given("^Practitioner request with \"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\" and headers \"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\"$")
	public void practitioner_request_with_and_headers(String scenarioName, String parameter1, String parameter2, String page, String size, String clientName, String userId, String trackingId, String clientSessionId, String submitDateTime, String userRole, String mgwAppId) throws Throwable 
	{
		paramValue=parameter1;
		paramValue1=parameter2;
		//Header created and stored in map
		//Map<String, String> headers1 = header(clientName,userId,trackingId,clientSessionId,submitDateTime,userRole,mgwAppId);
		//Request creation
		if(scenarioName.contains("PractitionerByName")) {
			req = given().headers(headers1).params("lastName", paramValue, "firstName", paramValue1, "page", page,"size", size).spec(requestSpecification(serviceName));
		}
		else if(scenarioName.toLowerCase().contains("withoutparams")) {			
			req = given().headers(headers1).spec(requestSpecification(serviceName)).basePath(paramValue);        
			
		}
	}
	
	
	@When("^user submits the GET API practitioner request for \"([^\"]*)\",\"([^\"]*)\"$")
	public void user_submits_the_GET_API_practitioner_request_for(String arg1, String arg2) throws Throwable {
		// Write code here that turns the phrase above into concrete actions
		scenarioName=arg1;
		filename=arg2;
		//Generating response and storing in respective folders 
		if(scenarioName.equalsIgnoreCase("PractitionerByNPI")) {
			resp = req.when().get().then().spec(responseSpecification()).log().all().extract().response();
	 		writeRespToJsonFile (resp,filename,serviceName);
		}
		else if(scenarioName.toLowerCase().contains("withoutparams")) {
			String[] s = scenarioName.split("-");
			APIResource resource = APIResource.valueOf(s[0]);
			resp=req.when().get(resource.getResource()).then().spec(responseSpecification()).log().all().extract().response();
			System.out.println(filename);
	 		writeRespToJsonFile(resp, filename, serviceName);
		}	
		else {
			APIResource resource = APIResource.valueOf(scenarioName);
			resp=req.when().get(resource.getResource()).then().spec(responseSpecification()).log().all().extract().response();
			System.out.println(filename);
	 		writeRespToJsonFile(resp, filename, serviceName);
			}
	    }	
	
	//Checking response status code for success scenarios
	@Then("^practitioner response should be successful$")
	public void practitioner_response_should_be_successful() throws Throwable {
	    // Write code here that turns the phrase above into concrete actions
		Assert.assertEquals(resp.getStatusCode(),200);
	}
	
	
	@Then("^practitioner response should be successful with \"([^\"]*)\"$")
	public void practitioner_response_should_be_successful_with(String arg1) throws Throwable {
	    // Write code here that turns the phrase above into concrete actions
		int expctdRespCode=Integer.parseInt(arg1);
		Assert.assertEquals(resp.getStatusCode(),expctdRespCode);
	}
	
	//Checking errorcode - both success and error scenarios
	@Then("^practitioner response status errorCode should be \"([^\"]*)\"$")
	public void practitioner_response_status_errorCode_should_be(String arg1) throws Throwable {
	    // Write code here that turns the phrase above into concrete actions
		Assert.assertEquals(arg1,getJsonPath(resp,"status.errorCode"));
	}

	//Checking errorMsg - only error scenarios
	@Then("^practitioner response Errormessage is \"([^\"]*)\"$")
	public void practitioner_response_Errormessage_is(String arg1) throws Throwable {
	    // Write code here that turns the phrase above into concrete actions
		Assert.assertEquals(arg1,getJsonPath(resp,"status.errorMessage"));
	}

	//Audit Validation
	@Then("^practitioner audit validation against DB using \"([^\"]*)\"$")
	public void practitioner_audit_validation_against_DB_using(String arg1) throws Throwable {
		if(arg1.equalsIgnoreCase("y")){
			auditHeader(resp);
		}
	}

	//Payload Validation
	@Then("^practitioner payload validation against DB using \"([^\"]*)\"$")
	public void practitioner_payload_validation_against_DB_using(String arg1) throws Throwable {
		if(arg1.equalsIgnoreCase("y")){
			String PROJECTPATH = System.getProperty("user.dir"); 
			System.out.println(filename);
		    String respfile= PROJECTPATH + File.separator + "Responses"+File.separator+"Practitioner" + File.separator +filename+"_Response"+".json";
		    DocumentContext context2 = Utils.getJSONDocumentContext(respfile);
			payloadHeader(context2,resp);
			}
	}
	
	//Validation against source
	@Then("^practitioner response fields validation against DB$")
	public void practitioner_response_fields_validation_against_DB_1() throws Throwable {
		PractitionerValidation p=new PractitionerValidation();
		System.out.println(paramValue+" "+paramValue1+" "+scenarioName);
		List<Practitioner> expectedResult = p.getPractionerExpectedResult(paramValue,paramValue1,scenarioName);
		List<Practitioner> actualResult = p.getPractionerActualResult(resp);
		List<Practitioner> templist1 = p.practitionerDbValidation(expectedResult,actualResult);
		if(actualResult.size()==templist1.size()) {
			System.out.println("Matched Records: "+templist1);
			System.out.println("Passed. All "+actualResult.size()+" records of response has matched with DB");
		}
		else {
			System.out.println("Failed. Some records have mismatched.");
		}
		String s = resp.getBody().asString().valueOf("paginations.totalElements");
		System.out.println(s);
		//Assert.assertEquals(expectedResult.size(), resp.path("paginations.totalElements"));
	}
}
*/