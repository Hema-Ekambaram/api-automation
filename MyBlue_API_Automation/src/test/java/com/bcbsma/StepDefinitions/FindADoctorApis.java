package com.bcbsma.StepDefinitions;

import static io.restassured.RestAssured.given;

import java.util.HashMap;
import java.util.Map;
import com.bcbsma.Utilities.Utils;
import cucumber.api.java.en.Given;
import cucumber.api.java.en.Then;
import cucumber.api.java.en.When;
import io.restassured.RestAssured;
import io.restassured.path.json.JsonPath;
import io.restassured.response.Response;
import io.restassured.specification.RequestSpecification;

public class FindADoctorApis extends Utils {

	// Variables declaration
	public static Response response;
	public static String responsetoken;
	public static String jsresponsebody;
	public static String bearertoken;
	public static Map<String, String> hm;
	public static RequestSpecification Request;
	public static String responsebody;
	public static String nsresponsebody;
	public static JsonPath js, resp;
	public static int statusCode;
	String filename;
	String serviceName = "LoginApi";
	String scenarioName;
	public static int expectedStatus = 200;
	public static String Vendormembernumber;
	public static String FADVendormemnum;

	// Login API
	@Given("^Get the tokens and Encrypt Login messgae and login to the user \"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\"$")

	public void get_the_tokens_and_Encrypt_Login_messgae_and_login_to_the_user(String URL, String Tokenpath,
			String BaseURI, String Postpath, String username, String password, String Loginpostpath) throws Throwable {

		filename = URL;
		RestAssured.baseURI = URL;
		Request = RestAssured.given().log().all();
		response = Request.get(Tokenpath);
		responsetoken = response.getBody().asString();
		System.out.println(responsetoken);

		filename = username;
		RestAssured.baseURI = BaseURI;

		js = new JsonPath(responsetoken);

		String key2 = js.getString("key2id");
		String key1 = js.getString("key1id");

		Request = RestAssured.given().log().all().header("Content-Type", "application/json")
				.body("{\"mesg\":\"{\\\"useridin\\\":\\\"" + username + "\\\",\\\"passwordin\\\":\\\"" + password
						+ "\\\",\\\"key2id\\\":\\\"" + key2 + "\\\"}\",\"key1id\":\"" + key1 + "\"}");
		response = Request.post(Postpath);
		responsebody = response.getBody().asString();
		System.out.println("The Response body for request is:" + responsebody);

		Request = RestAssured.given().log().all().header("Content-Type", "application/json").body(responsebody);
		response = Request.post(Loginpostpath);
		jsresponsebody = response.getBody().asString();
		resp = new JsonPath(jsresponsebody);
		bearertoken = resp.getString("access_token");
		System.out.println("The jsresponsebody body for request is:" + jsresponsebody);
		System.out.println("The bearer token is:" + bearertoken);
	}

	// Network Summary API

	@When("^User submits the GET API Networksummary request for \"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\"$")
	public void user_submits_the_GET_API_Networksummary_request_for(String ScenarioName, String Testcasedescription,
			String Networksummaryapi, String XClientName, String XClientVersion, String Username) {
		// Headers Declaration
		String XClientSessionId = "WEB_v3.0_" + UUID();
		String XTrackingId = XClientSessionId;
		Map<String, String> map = new HashMap<String, String>();
		map.put("X-ClientSessionId", XClientSessionId);
		map.put("X-ClientName", XClientName);
		map.put("X-ClientVersion", XClientVersion);
		map.put("X-TrackingId", XTrackingId);
		map.put("Authorization", "Bearer " + bearertoken);
		// Network Summary Response
		Request = given().log().all().headers(map);
		response = Request.get(Networksummaryapi);
		nsresponsebody = response.getBody().asString();
		// Vendor member number
		resp = new JsonPath(nsresponsebody);
		Vendormembernumber = resp.getString("members.fadVendorMemberNumber");
		FADVendormemnum = Vendormembernumber.toString();

		System.out.println("The Response body for request is:" + nsresponsebody);
		System.out.println("The Vendor member number is:" + FADVendormemnum);

	}

	// Network Summary response validation
	@Then("^Networksummary response status errorCode should be \"([^\"]*)\"$")
	public void networksummary_response_status_errorCode_should_be(String ExpectedResult) {
		int expctdRespCode = Integer.parseInt(ExpectedResult);
		if (response.getStatusCode() == expctdRespCode) {
			System.out.println("Network Summary Response is Successful");
		} else {
			System.out.println("Network Summary Response is not Successful");
		}

	}

	// Review Questions API
	@When("^User submits the GET API ReviewQuestions request for \"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\"$")
	public void user_submits_the_GET_API_ReviewQuestions_request_for(String ScenarioName, String Testcasedescription,
			String Reviewquestionsapi, String XClientName, String XClientVersion, String Username) {
		// Headers Declaration
		String XClientSessionId = "WEB_v3.0_" + UUID();
		String XTrackingId = XClientSessionId;
		Map<String, String> map = new HashMap<String, String>();
		map.put("X-ClientSessionId", XClientSessionId);
		map.put("X-ClientName", XClientName);
		map.put("X-ClientVersion", XClientVersion);
		map.put("X-TrackingId", XTrackingId);
		map.put("Authorization", "Bearer " + bearertoken);
		// Review questions API Response
		Request = given().log().all().headers(map);
		response = Request.get(Reviewquestionsapi);
		nsresponsebody = response.getBody().asString();
		resp = new JsonPath(nsresponsebody);
		System.out.println("The Response body for request is:" + nsresponsebody);
		}

	// Review Questions response validation
	@Then("^ReviewQuestions response status Code should be \"([^\"]*)\"$")
	public void ReviewQuestions_response_status_Code_should_be(String ExpectedResult) {
		int expctdRespCode = Integer.parseInt(ExpectedResult);
		if (response.getStatusCode() == expctdRespCode) {
			System.out.println("Review Questions Response is Successful");
		} else {
			System.out.println("Review Questions Response is not Successful");
		}

	}

}