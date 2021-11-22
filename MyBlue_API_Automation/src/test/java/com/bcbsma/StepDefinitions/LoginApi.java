/*package com.bcbsma.StepDefinitions;

import java.io.File;
import java.util.Map;

import org.junit.Assert;

import com.bcbsma.Utilities.Utils;
import com.jayway.jsonpath.DocumentContext;

import io.cucumber.java.en.Given;
import io.cucumber.java.en.When;
//import cucumber.api.java.en.Given;
//import cucumber.api.java.en.Then;
//import cucumber.api.java.en.When;
import io.restassured.RestAssured;
import io.restassured.path.json.JsonPath;
import io.restassured.response.Response;
import io.restassured.specification.RequestSpecification;

public class LoginApi extends Utils {
	public static Response response;
	public static String key1;
	public static String key2;
	public static String responsetoken;
	public static String jsresponsebody;
	public static Map<String, String> hm;
	public static RequestSpecification Request;
	public static String responsebody;
	public static JsonPath js;
	public static int statusCode;
	String filename;
	String serviceName="LoginApi";
	String scenarioName;
	public static int expectedStatus=200;
	est for "<ScenarioName>","<Testcasedescription>","<Networksummaryapi>", "<XClientName>","<Authorization>","<XClientVersion>","<XTrackingId>","<XClientSessionId>","<Contenttype>","<Vendormembernumber>"
	
	@Given("^Get the tokens and Encrypt Login messgae and login to the user \"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\"$")
	public void get_the_tokens_and_Encrypt_Login_messgae_and_login_to_the_user(String URL,String Tokenpath,String BaseURI, String Postpath,String username, String password,String Loginpostpath) throws Throwable {
		//scenarioName=name;
		filename=URL;
		RestAssured.baseURI=URL;
		Request=RestAssured.given().log().all();
    	response=Request.get(Tokenpath);
    	responsetoken=response.getBody().asString();
    	System.out.println(responsetoken);
    	
    	//scenarioName=name;
		filename=username;
		RestAssured.baseURI=BaseURI;
    	
		       
		js=new JsonPath(responsetoken);
		   
		key2=js.getString("key2id");
		key1=js.getString("key1id");
		
		
		
		Request=RestAssured.given().log().all().header("Content-Type","application/json").body("{\"mesg\":\"{\\\"useridin\\\":\\\""+username+"\\\",\\\"passwordin\\\":\\\""+password+"\\\",\\\"key2id\\\":\\\""+key2+"\\\"}\",\"key1id\":\""+key1+"\"}");
        response=Request.post(Postpath);
        responsebody=response.getBody().asString();
        System.out.println("The Response body for request is:" +responsebody);

        
        Request=RestAssured.given().log().all().header("Content-Type","application/json").body(responsebody);
        response=Request.post(Loginpostpath);
        jsresponsebody=response.getBody().asString();
        System.out.println("The jsresponsebody body for request is:" +jsresponsebody);
        
        
        
        /*int expctdRespCode=Integer.parseInt(ExpectedResult);
   		Assert.assertEquals(response.getStatusCode(),expctdRespCode);
		 
	   
	}

	@When("^Pass the url and required data to get tokens and login \"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\"$")
	public void pass_the_url_and_required_data_to_get_tokens_and_login(String name, String BaseURI, String Postpath,String username, String password,String Loginpostpath) throws Throwable {
		scenarioName=name;
		filename=username;
		RestAssured.baseURI=BaseURI;
		   
    	Request=RestAssured.given().log().all().header("Content-Type","application/json").body("{\"mesg\":\"{\\\"useridin\\\":\\\""+username+"\\\",\\\"passwordin\\\":\\\""+password+"\\\",\\\"key2id\\\":\\\""+key2+"\\\"}\",\"key1id\":\""+key1+"\"}");
        response=Request.post(Postpath);
        responsebody=response.getBody().asString();
        System.out.println("The Response body for request is:" +responsebody);

        
        Request=RestAssured.given().log().all().header("Content-Type","application/json").body(responsebody);
        response=Request.post(Loginpostpath);
        jsresponsebody=response.getBody().asString();
        System.out.println("The jsresponsebody body for request is:" +jsresponsebody);
     
	    }
	

	   @Then("^validate the response of Encrypt login\"([^\"]*)\"$")
       public void validate_the_response_of_Encrypt_login(String ExpectedResult) throws Throwable {
    	   
    	int expctdRespCode=Integer.parseInt(ExpectedResult);
   		Assert.assertEquals(response.getStatusCode(),expctdRespCode);
   
        }

}*/


