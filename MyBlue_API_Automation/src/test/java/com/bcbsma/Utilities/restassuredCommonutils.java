package com.bcbsma.Utilities;

import static io.restassured.RestAssured.given;

import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

import io.restassured.RestAssured;
import io.restassured.path.json.JsonPath;
import io.restassured.response.Response;
import io.restassured.specification.RequestSpecification;



public class restassuredCommonutils {
	public static String responsebody;
	public static String jsresponsebody;
	public static Response response;
	public static String responsetoken;
	public static Response tokenresponse;
	public static RequestSpecification Request;
	public static int statusCode;

	public static String getmethodCommon(String url,String serviceName,String Testdescription) throws IOException
	{
		RestAssured.baseURI=ReadConfig.readParamValue(url);
		Request=RestAssured.given().log().all();
    	response=Request.get();
    	Utils.writeRespToJsonFile(response,Testdescription, serviceName);
        responsetoken=response.getBody().asString();
        return responsetoken;
	}
	
	public static String postmethodCommon(String url,String username,String password,String key1,String key2,String serviceName,String Testdescription) throws IOException 
	{
        
		RestAssured.baseURI=ReadConfig.readParamValue(url);
		Request=RestAssured.given().log().all().header("Content-Type","application/json").body("{\"mesg\":\"{\\\"useridin\\\":\\\""+username+"\\\",\\\"passwordin\\\":\\\""+password+"\\\",\\\"key2id\\\":\\\""+key2+"\\\"}\",\"key1id\":\""+key1+"\"}");
        response=Request.post();
        Utils.writeRespToJsonFile(response,Testdescription,serviceName);
        statusCode=response.getStatusCode();
        responsebody=response.getBody().asString();
		return responsebody;
}
	
	public static String jsonpostCommon(String url,String res,String serviceName,String Testdescription) throws IOException
	{
        
		RestAssured.baseURI=ReadConfig.readParamValue(url);
   
    	RequestSpecification Request=RestAssured.given().log().all().header("Content-Type","application/json").body(res);
        response=Request.post();
        Utils.writeRespToJsonFile(response,Testdescription,serviceName);
        jsresponsebody=response.getBody().asString();
     
		return jsresponsebody;
}
	
	public static String getNetworkSummaryapi(String url,Map map,String serviceName,String Testdescription) throws IOException
	{
        
		 Request=given().log().all().headers(map);	
	     response=Request.get(ReadConfig.readParamValue("Networksummaryapi"));		
	     Utils.writeRespToJsonFile(response,Testdescription,serviceName);
	     statusCode=response.getStatusCode();
	     jsresponsebody=response.getBody().asString();
         return jsresponsebody;
}
	public static String getReviewQuestionsapi(String url,Map map,String serviceName,String Testdescription) throws IOException
	{
        
		 Request=given().log().all().headers(map);
	     response=Request.get(ReadConfig.readParamValue("Reviewquestionsapi"));
	     Utils.writeRespToJsonFile(response,Testdescription,serviceName);
	     statusCode=response.getStatusCode();
	     jsresponsebody=response.getBody().asString();
     		return jsresponsebody;
}
	public static String getProceduresummaryapi(String url,Map map,String serviceName,String Testdescription,String FADvendormembernumber) throws IOException
	{
        
		 Request=given().log().all().headers(map);
	     response=Request.get(ReadConfig.readParamValue("Proceduressummaryapi"));
	     Utils.writeRespToJsonFile(response,Testdescription,serviceName);
	     statusCode=response.getStatusCode();
	     jsresponsebody=response.getBody().asString();
     		return jsresponsebody;
}
	public static String getProceduresummaryerror(String url,Map map,String serviceName,String Testdescription) throws IOException
	{
        
		 Request=given().log().all().headers(map);
	     response=Request.get(ReadConfig.readParamValue("Proceduressummary"));
	     Utils.writeRespToJsonFile(response,Testdescription,serviceName);
	     statusCode=response.getStatusCode();
	     jsresponsebody=response.getBody().asString();
     		return jsresponsebody;
}
	
	
	
	public static Map headersdata(String clientName,String clientVersion,String bearertoken)
	{
		String XClientSessionId =   "WEB_v3.0_"+Utils.UUID();
		String XTrackingId= XClientSessionId;
		Map<String, String> map = new HashMap<String, String>();
	    map.put("X-ClientSessionId",XClientSessionId);
	    map.put("X-ClientName",clientName);
	    map.put("X-ClientVersion",clientVersion);
	    map.put("X-TrackingId",XTrackingId);
	    map.put("Authorization","Bearer "+bearertoken);
		return map;
		
	}
	
	
	public static int statusCode()
	{
		statusCode=response.getStatusCode();
		return statusCode;
		
	}
	
}
