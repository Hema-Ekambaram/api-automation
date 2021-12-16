package com.bcbsma.Utilities;

import java.io.IOException;
import cucumber.api.Scenario;
import io.restassured.RestAssured;

import com.aventstack.extentreports.ExtentReports;
import com.aventstack.extentreports.ExtentTest;
import com.aventstack.extentreports.GherkinKeyword;
import com.aventstack.extentreports.Status;
import com.aventstack.extentreports.markuputils.ExtentColor;
import com.aventstack.extentreports.markuputils.MarkupHelper;

public class extentTestManager {
	
	//public static ExtentReports extent = extentReporting.getInstance();
	
	
public static void passReport(String Methodname) throws IOException
{   
 extentReporting.getTest().log(Status.PASS, MarkupHelper.createLabel(Methodname, ExtentColor.GREEN));
	
}
	
public static void failReport(String Methodname) throws IOException
{   
	extentReporting.getTest().log(Status.FAIL, MarkupHelper.createLabel(Methodname, ExtentColor.RED));
	
}

public static void ExtentLogs(String Lable,String methodname) throws IOException
{

	//extentReporting.createTest(methodname, methodname);
	extentReporting.getTest().log(Status.INFO,MarkupHelper.createLabel(Lable,ExtentColor.INDIGO));
}

public static void statuscode_extentLogs(String URL,int status,String response,String urlName,String serviceName,String TestDescription) throws IOException
{
	 if(status==200)
     {
		// extentReporting.createTest(methodname, methodname);
		 extentReporting.getTest().log(Status.INFO,"The Given " +urlName+ " is: " +URL);
		 extentReporting.getTest().log(Status.PASS,"The Statuscode for the given " +urlName+ " is: "  +status+  " as expected" );
		 extentReporting. getTest().log(Status.INFO,"The Response for " +urlName+ " is: <a href='H:///api-automation/MyBlue_API_Automation/Responses/"+serviceName+"/"+TestDescription+"_Response.json'>"+urlName+"</a>");
		 //extentReporting.extent.addTestRunnerOutput("<a href='H:///api-automation/MyBlue_API_Automation/Responses/"+serviceName+"/"+TestDescription+"_Response'></a>");
     }
	 else
	 {
    // createTest(methodname, methodname);
     extentReporting.getTest().log(Status.FAIL,"The Statuscode for the given " +URL+ " is: "  +status+  " not as expected");
     extentReporting.getTest().log(Status.INFO,MarkupHelper.createLabel(response,ExtentColor.ORANGE));	 
	 }
}

public static void extentlogsTest(String Lable) throws IOException
{

	extentReporting.getTest().log(Status.INFO,"The FAD Vendor Number is: " +Lable);
}

public static void extentlogsmatch(String firstname,String lastname) throws IOException
{

	extentReporting.getTest().log(Status.INFO,"Member information of  " +firstname + " " + lastname+ " matches the request");
}

public static void extentlogsdoesnotmatch(String firstname,String lastname) throws IOException
{

	extentReporting.getTest().log(Status.INFO,"Member information  " +firstname + " " + lastname+ " does not matches the request");
}

public static void extentnetworkmatch(String firstname,String lastname) throws IOException
{

	extentReporting.getTest().log(Status.INFO,"Network information of  " +firstname + " " + lastname+ " matches the request");
}

public static void extentlnetworkdoesnotmatch(String firstname,String lastname) throws IOException
{

	extentReporting.getTest().log(Status.INFO,"Network information  " +firstname + " " + lastname+ " does not matches the request");
}

public static void statuscode_extentLogs(int status,String methodname) throws IOException
{
	 if(status==200)
     {
	// createTest(methodname, methodname);
		 extentReporting.getTest().log(Status.PASS,"The Statuscode is "  +status+  " as expected");
     }
	 else
	 {
     //createTest(methodname, methodname);
     extentReporting.getTest().log(Status.FAIL,"The Statuscode is "  +status+  " not as expected");
	 }
}


public static void extentlogsInfo(String key1,String key2)
{
	extentReporting.getTest().info("The Key1id value is "+key1+"");
	extentReporting.getTest().info("The key2id value is "+key2+"");
	}
}



