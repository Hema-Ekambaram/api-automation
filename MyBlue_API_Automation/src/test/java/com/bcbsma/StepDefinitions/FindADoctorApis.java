package com.bcbsma.StepDefinitions;

import static io.restassured.RestAssured.given;
import static org.testng.Assert.assertEquals;

import cucumber.api.java.en.And;
import cucumber.api.java.en.Given;
import cucumber.api.java.en.Then;
import cucumber.api.java.en.When;
import cucumber.api.junit.Cucumber;

import java.io.File;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

import org.junit.runner.RunWith;

import com.bcbsma.Utilities.ReadConfig;
import com.bcbsma.Utilities.Utils;
import com.bcbsma.Utilities.restassuredCommonutils;
import com.bcbsma.Utilities.extentTestManager;

import io.restassured.RestAssured;
import io.restassured.path.json.JsonPath;
import io.restassured.response.Response;
import io.restassured.specification.RequestSpecification;



@RunWith(Cucumber.class)
public class FindADoctorApis extends Utils{
	
	// Variables declaration
	public static Response response;
	public static String responsetoken;
	public static String jsresponsebody;
	public static String bearertoken;
	public static String methodname;
	public static String ns,rq;
	public static Map<String, String> hm;
	public static RequestSpecification Request;
	public static String responsebody;
	public static String nsresponsebody,nsresponsebody1,rqresponsebody;
	public static JsonPath js,resp, nsresp;
	public static int statusCode;
	String filename;
	String serviceName="FAD";
	String scenarioName;
	public static int expectedStatus=200;
	public static String Vendormembernumber;
	public static String FADVendormemnum;
	public static String ps,ps1;
	
	public static String firstname1 = null;
	public static String lastname1 =null;
    public static String relationship1 =null;
	public static String networkid1 =null;
	public static String networkname1 =null;
	public static String indicator = null;
	
	public static String psresponsebody,psresponsebody1;
	
	
	
	// Login API
	@Given("^Get the tokens and Encrypt Login messgae and login to the user \"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\"$")
	public void get_the_tokens_and_Encrypt_Login_messgae_and_login_to_the_user(String username, String password, String TokenTestDescription, String LoginEncryptDescription, String LoginDescription) throws Throwable {
			
		methodname=Thread.currentThread().getStackTrace()[1].getMethodName();
		
		responsetoken=restassuredCommonutils.getmethodCommon("Tokenurl",serviceName,TokenTestDescription);
		
		statusCode=restassuredCommonutils.statusCode();
		
		
        extentTestManager.statuscode_extentLogs(RestAssured.baseURI,statusCode,responsetoken,"Tokenurl",serviceName,TokenTestDescription);
    	     
		js=new JsonPath(responsetoken);
		   
		String key2=js.getString("key2id");
		String key1=js.getString("key1id");
		extentTestManager.extentlogsInfo(key1, key2);
		
		responsebody=restassuredCommonutils.postmethodCommon("Loginapi",username,password,key1,key2,serviceName,LoginEncryptDescription);
		statusCode=restassuredCommonutils.statusCode();
		
        extentTestManager.statuscode_extentLogs(ReadConfig.readParamValue("Loginapi"),statusCode,responsebody,"Loginapi",serviceName,LoginEncryptDescription);
        
        jsresponsebody=restassuredCommonutils.jsonpostCommon("Loginpostpath",responsebody,serviceName,LoginDescription);
        statusCode=restassuredCommonutils.statusCode();

        resp =new JsonPath(jsresponsebody);
        bearertoken = resp.getString("access_token");
        extentTestManager.statuscode_extentLogs(RestAssured.baseURI,statusCode,jsresponsebody,"Loginpostpath",serviceName,LoginDescription);
        
	}
        
    // Network Summary API    
	@When("^User submits the GET API Networksummary request for \"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\"$")
	public void user_submits_the_GET_API_Networksummary_request_for(String ScenarioName, String Testcasedescription, String XClientName, String XClientVersion, String Username) throws Throwable {
		// Headers Declaration
		methodname=Thread.currentThread().getStackTrace()[1].getMethodName();
		
		Map map=restassuredCommonutils.headersdata(XClientName,XClientVersion,bearertoken);
		
		//Network Summary Response
	   
	    nsresponsebody=restassuredCommonutils.getNetworkSummaryapi("Networksummaryapi",map,serviceName,Testcasedescription);
	   
	    statusCode=restassuredCommonutils.statusCode();
	    //Vendor member number 
	    nsresp=new JsonPath(nsresponsebody);
        Vendormembernumber= nsresp.getString("members.fadVendorMemberNumber");
		FADVendormemnum = Vendormembernumber.toString();
		firstname1=nsresp.getString("members[0].firstName");
    	lastname1 =nsresp.getString("members[0].lastName");
    	relationship1 =nsresp.getString("members[0].relationship");
    	networkid1 =nsresp.getString("networks[0].id");
    	networkname1 =nsresp.getString("networks[0].name");
    	indicator = nsresp.getString("networks[0].planIndicator");
    	ns = ReadConfig.readParamValue("Networksummaryapi");
  	
		extentTestManager.statuscode_extentLogs(ns,statusCode,nsresponsebody1,"Networksummaryapi",serviceName,Testcasedescription);
		extentTestManager.extentlogsTest(FADVendormemnum);
        
	} 
	
	
	// Network Summary response validation
		
	    @Then("^Networksummary response status responseCode should be \"([^\"]*)\"$")
		public void networksummary_response_status_responseCode_should_be(String ExpectedResult) throws IOException {
	    	methodname=Thread.currentThread().getStackTrace()[1].getMethodName();
			int expctdRespCode=Integer.parseInt(ExpectedResult);
			if(statusCode==expctdRespCode)
			{ System.out.println("Network Summary Response is Successful");
			extentTestManager.statuscode_extentLogs(expctdRespCode,methodname);
			}
			else
				{System.out.println("Network Summary Response is not Successful" +expctdRespCode);
				extentTestManager.failReport(methodname);
				}
				
		}
	 // Network Summary API    
	    @When("^User submits the GET API Networksummary request with null values \"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\"$")
	    public void user_submits_the_GET_API_Networksummary_request_with_null_values(String ScenarioName, String Testcasedescription, String XClientName, String XClientVersion, String Username) throws Throwable {
			
			methodname=Thread.currentThread().getStackTrace()[1].getMethodName();
			
			if (XClientName != null  || XClientVersion != null) {
				XClientName = " ";
				XClientVersion = " ";
			}
			Map map=restassuredCommonutils.headersdata(XClientName,XClientVersion,bearertoken);
			nsresponsebody1=restassuredCommonutils.getNetworkSummaryapi("Networksummaryapi",map,serviceName,Testcasedescription);
		    statusCode=restassuredCommonutils.statusCode(); 
		    nsresp=new JsonPath(nsresponsebody1);
			extentTestManager.statuscode_extentLogs(ns,statusCode,nsresponsebody1,"Networksummaryapi",serviceName,Testcasedescription);
			
		} 
	    
	    @Then("^networksummary response Errormessage is \"([^\"]*)\",\"([^\"]*)\"$")
	    public void networksummary_response_Errormessage_is(String errormessage,int responsecode) throws Throwable {
	    	methodname=Thread.currentThread().getStackTrace()[1].getMethodName();
	    	 String message = resp.getString("members.message");
	    	
	    	
	    if(statusCode == responsecode)
			{ System.out.println("Request failed with the error message: " +message);
			extentTestManager.statuscode_extentLogs(responsecode,methodname);
			}
	    	
	    }
	    
	@Then("^networksummary response structure should contain \"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\"$")
	    public void networksummary_response_structure_should_contain(String firstname, String lastname, String relationship, String networkid, String networkname, String planindicator) throws Throwable {
		 methodname=Thread.currentThread().getStackTrace()[1].getMethodName();
		 if(firstname .equals(firstname1)||lastname.equals(lastname1)||relationship .equals(relationship1))
			 extentTestManager.extentlogsmatch(firstname1,lastname1);
	    	else
	    		extentTestManager.extentlogsdoesnotmatch(firstname1,lastname1);
		 
	    	if(networkid .equals( networkid1 )||networkname.equals(networkname1)||planindicator.equals(indicator))
	    			    		extentTestManager.extentnetworkmatch(firstname1,lastname1);
	    	else
	    			    		extentTestManager.extentlnetworkdoesnotmatch(firstname1,lastname1);
	}

	// Review Questions API
	    @When("^User submits the GET API ReviewQuestions request for \"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\"$")
	    public void user_submits_the_GET_API_ReviewQuestions_request_for(String ScenarioName, String Testcasedescription, String XClientName, String XClientVersion, String Username) throws Throwable 
	    {
		// Headers Declaration
	    Map map=restassuredCommonutils.headersdata(XClientName,XClientVersion,bearertoken);
		// Review questions API Response
		
		 rqresponsebody=restassuredCommonutils.getReviewQuestionsapi("Reviewquestionsapi",map,serviceName,Testcasedescription);
		 statusCode=restassuredCommonutils.statusCode();
		 rq = ReadConfig.readParamValue("Reviewquestionsapi");
		resp = new JsonPath(nsresponsebody);
		System.out.println("The Response body for request is:" + nsresponsebody);
		
		extentTestManager.statuscode_extentLogs(rq,statusCode,nsresponsebody,"Reviewquestionsapi",serviceName,Testcasedescription);
		}

	// Review Questions response validation
	@Then("^ReviewQuestions response status Code should be \"([^\"]*)\"$")
	public void ReviewQuestions_response_status_Code_should_be(String ExpectedResult) throws IOException {
		int expctdRespCode = Integer.parseInt(ExpectedResult);
		if (statusCode == expctdRespCode) {
			System.out.println("Review Questions Response is Successful");
			extentTestManager.statuscode_extentLogs(expctdRespCode,methodname);
		} else {
			System.out.println("Review Questions Response is not Successful");
		}

	}
	// Procedure summary API
	@When("^User submits the GET API Procedure summary request for \"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\"$")
	public void user_submits_the_GET_API_Procedure_summary_request_for(String ScenarioName, String Testcasedescription, String XClientName, String XClientVersion, String Username) throws Throwable 
    {
	// Headers Declaration
    Map map=restassuredCommonutils.headersdata(XClientName,XClientVersion,bearertoken);
	Request=given().log().all().headers(map);
    ps= ReadConfig.readParamValue("Proceduressummaryapi");
    System.out.println("value of ps: "+ps);
    psresponsebody=restassuredCommonutils.getProceduresummaryapi(ps,map,serviceName,Testcasedescription,FADVendormemnum);
    System.out.println("value of ps112: "+psresponsebody);
    extentTestManager.statuscode_extentLogs(ps,statusCode,psresponsebody,"Proceduressummaryapi",serviceName,Testcasedescription);	
	}

//Procedure summary response validation
	@Then("^Procedure summary response status Code should be \"([^\"]*)\"$") 
	public void procedure_summary_response_status_Code_should_be(String ExpectedResult) throws IOException {
	int expctdRespCode = Integer.parseInt(ExpectedResult);
	statusCode=restassuredCommonutils.statusCode();
	if (statusCode == expctdRespCode) {
		System.out.println("Procedure summary Response is Successful");
		extentTestManager.statuscode_extentLogs(expctdRespCode,methodname);
	} else {
		System.out.println("Procedure summary Response is not Successful");
	}
	
	}
	
	@When("^User submits the GET API Procedure summary request with no FADVendormember number \"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\",\"([^\"]*)\"$")
	public void user_submits_the_GET_API_Procedure_summary_request_with_no_FADVendormember_number(String ScenarioName, String Testcasedescription, String XClientName, String XClientVersion, String Username)throws Throwable{
		Map map=restassuredCommonutils.headersdata(XClientName,XClientVersion,bearertoken);
	    Request=given().log().all().headers(map);
	    
	    ps1= ReadConfig.readParamValue("Proceduressummary");	   
	    psresponsebody=restassuredCommonutils.getProceduresummaryerror(ps1,map,serviceName,Testcasedescription);
		statusCode=restassuredCommonutils.statusCode();
		
		extentTestManager.statuscode_extentLogs(ps1,statusCode,psresponsebody,"Proceduressummary",serviceName,Testcasedescription);
		
	}
	
	@Then("^Procedure summary response Errormessage is \"([^\"]*)\",\"([^\"]*)\"$")
	public void procedure_summary_response_Errormessage_is(String errormessage,int responsecode) throws Throwable {
		
		methodname=Thread.currentThread().getStackTrace()[1].getMethodName();
		resp = new JsonPath(psresponsebody);
   	    String message = resp.getString("members.message");
     	response=Request.get(ReadConfig.readParamValue("Proceduressummary"));
       if(response.getStatusCode() == responsecode)
		{ System.out.println("Request failed with the error message: " +message);
		extentTestManager.statuscode_extentLogs(responsecode,methodname);}
	}
	    

}