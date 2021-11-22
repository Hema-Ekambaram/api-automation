package com.bcbsma.Utilities;

import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintStream;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Properties;
import java.util.Random;

import org.junit.Assert;

import com.google.gson.internal.LinkedTreeMap;
import com.jayway.jsonpath.Configuration;
import com.jayway.jsonpath.DocumentContext;
import com.jayway.jsonpath.JsonPath;
import com.jayway.jsonpath.spi.json.GsonJsonProvider;
import com.jayway.jsonpath.spi.mapper.GsonMappingProvider;

import io.restassured.builder.RequestSpecBuilder;
import io.restassured.builder.ResponseSpecBuilder;
import io.restassured.filter.log.RequestLoggingFilter;
import io.restassured.filter.log.ResponseLoggingFilter;
import io.restassured.http.ContentType;
import io.restassured.response.Response;
import io.restassured.specification.QueryableRequestSpecification;
import io.restassured.specification.RequestSpecification;
import io.restassured.specification.ResponseSpecification;
import io.restassured.specification.SpecificationQuerier;


public class Utils {
	
	static RequestSpecification req=null;
	static RequestSpecification req1;
	static ResponseSpecification res;
	static RequestSpecification tokenreq;
	static ResponseSpecification tokenres;
	protected static int count1;
	//static Map<String,String> hdr;
	
	
	
	PrintStream streamlogger;
	//ExcelUtils ex= new ExcelUtils("./Configuration\\APIData.xls","Configuration");
	
	
	public RequestSpecification requestSpecification(String name) throws IOException
    {
		req=null;
        if(req==null)
        {
            streamlogger = new PrintStream(new FileOutputStream("log.txt"));          
            String addtnl="baseURI";
            req = new RequestSpecBuilder().setContentType(ContentType.JSON).setBaseUri(ReadConfig.readParamValue(name+addtnl)).addFilter(RequestLoggingFilter.logRequestTo(streamlogger)).addFilter(ResponseLoggingFilter.logResponseTo(streamlogger)).build();   
              
        }
        return req;
    }

	
	
	public ResponseSpecification responseSpecification()
	{
		res=null;
		if(res==null)
		{
		res = new ResponseSpecBuilder().expectContentType(ContentType.JSON).build();
		return res;
		}
		return res;
	}

	public String getJsonPath(Response response, String key)
	{
		String res = response.asString();
		io.restassured.path.json.JsonPath js = new io.restassured.path.json.JsonPath(res);
		//JsonPath js = new JsonPath(res);
		return js.getString(key);
		
	}
	
public void writeRespToJsonFile(Response resp, String filename, String sname)
	{
		String responseBody =  resp.getBody().prettyPrint();
		try {
			FileWriter file = new FileWriter("./Responses/"+sname+"\\"+filename+"_Response.json");
			file.write(responseBody);
			file.flush();
            file.close();
		} catch (IOException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
	}
	
	
	
//Implementation of header	
Map<String,String> hdr = new HashMap<String, String>();
public Map<String,String> header(String arg6, String arg8, String arg9, String arg10, String arg11) throws IOException
{
	
	long randomNumber = getRandomNumberlong();
    if(hdr!=null)
    {
    	System.out.println("Header in - if loop");
    	//System.out.println("Values: " +arg6+" "+arg7+" "+arg8+" "+arg9+" "+arg10+" "+arg11+" "+arg12);
    
    	
    	hdr.clear();
    	if(arg6.isEmpty()){ 
   	 		hdr.put("X-ClientName",arg6);  }  
    		else{
    			hdr.put("X-ClientName",arg6+randomNumber);}
    		
   	 	//hdr.put("X-UserId", arg7+randomNumber);
   	 	
   	 	if(arg8.isEmpty()){
   	 		hdr.put("X-TrackingId", arg8); }
   	 		else{
   	 			hdr.put("X-TrackingId", arg8+randomNumber);}
   	 if(arg8.isEmpty()){
	 		hdr.put("X-ClientSessionId", arg8); }
   	 else {
   	 	hdr.put("X-ClientSessionId",arg9+randomNumber);}
   	 
   	 	if(arg10.isEmpty()){
	 		hdr.put("X-ClientVersion", arg10); }
	 		else{
	 			hdr.put("X-ClientVersion", arg10+randomNumber);}
	 	
	 if(arg11.isEmpty()){
	 		hdr.put("Content-Type", arg11); }
	 		else{
	 			hdr.put("Content-Type", arg11+randomNumber);}
   	 	
   	 	/*if(arg10.isEmpty()){
   	 		hdr.put("X-SubmitDateTime", arg10);}
   	 		else{
   	 			hdr.put("X-SubmitDateTime", arg10+randomNumber);}*/

   	 	//hdr.put("X-UserRole", arg11+randomNumber);
   	 	//hdr.put("X-Mgwapp-Id", arg12+randomNumber);
   	 	
   	 	System.out.println("Header tracking ID in if loop: "+arg8+randomNumber);
   	 	
    }
    return hdr;
}
        
//Implementation of audit validation
public void auditHeader(Response resp) throws SQLException{
	String audit = "Select * from IIBADMIN.ESS_TRANSMISSIONS_AUDIT where REQUEST_ID='"+resp.getHeader("X-TrackingId")+"'";
	System.out.println("Audit query: "+audit);
    Connection con=DBConnectivity.logConnection();
    //System.out.println("From DB mthd completed"+con.isClosed());
    PreparedStatement stmt = con.prepareStatement(audit);
    ResultSet rs=stmt.executeQuery();
    //System.out.println("Check result set: "+rs.getFetchSize());
    while(rs.next()){
    for(int i=0;i<hdr.size();i++){
    	
    	Assert.assertEquals(resp.getHeader("X-TrackingId"),rs.getString(rs.findColumn("REQUEST_ID")));
    	Assert.assertEquals(resp.getHeader("X-ClientName"),rs.getString(rs.findColumn("APPLICATION_ID")));
    	Assert.assertEquals(resp.getHeader("X-UserId"),rs.getString(rs.findColumn("USER_ID")));
    	Assert.assertEquals(resp.getHeader("X-ClientSessionId"),rs.getString(rs.findColumn("CLIENT_REQUEST_ID")));
    	//Assert.assertEquals(resp.getHeader("X-SubmitDateTime"),);
    	//Assert.assertEquals(resp.getHeader("X-Mgwapp-Id"),rs.getString(rs.findColumn("REQUEST_ID")));
    } 
    }
}

//Implementation of payload validation
public void payloadHeader(DocumentContext cntxt2, Response resp) throws SQLException{
	String payload = "Select * from IIBADMIN.GWY_PAYLOAD where REQUEST_ID='"+resp.getHeader("X-TrackingId")+"'";
	System.out.println("Payload query: "+payload);
    Connection con=DBConnectivity.logConnection();
    //System.out.println("From DB mthd payload completed");
    PreparedStatement stmt = con.prepareStatement(payload);
    ResultSet rs=stmt.executeQuery();
    //System.out.println("Response" +cntxt2.jsonString());
    while(rs.next()){
    do{		   
    		    	
//	    	if((rs.getString(rs.findColumn("TYPE"))).equalsIgnoreCase("REQUEST")){
//	    		Assert.assertEquals(cntxt1.jsonString(),rs.getString(rs.findColumn("PAYLOAD")));
//	    		System.out.println("Request Payload Matched");
//	    	}
	    	if(rs.getString(rs.findColumn("TYPE")).equalsIgnoreCase("RESPONSE")){
	    		//System.out.println("Inside payload validation step def");
	    		Assert.assertEquals(cntxt2.jsonString(),rs.getString(rs.findColumn("PAYLOAD")));
	    		//System.out.println("Response Payload Matched");
	    	}
	    	else{
	    		break;
	    	}
    } while(rs.next());
   }
}

public long getRandomNumberlong() {
	
	return System.currentTimeMillis();
}

public static DocumentContext getJSONDocumentContext(String file) throws IOException{
	DocumentContext context = null;
	String content = new String(Files.readAllBytes(Paths.get(file)));
    Configuration conf = Configuration.builder().jsonProvider(new GsonJsonProvider()).mappingProvider(new GsonMappingProvider()).build();
    context = JsonPath.using(conf).parse(content);
	return context;	
}


public static List getJSONList(DocumentContext context, String jsonExpression){
	List list = null;
	list = context.read(jsonExpression, List.class);		
	return list;	
}

	 
public static String getValueFromMap(LinkedTreeMap map, String key){
	Object obj = "";
	String value = "";
	obj = map.get(key);
	if(!(obj == null))
		value = obj.toString();
	
	return value;	
}
/**
 * @return property
 */


public static Properties getreadProperty(String propertyFileocation) {
	Properties prop = null;
	try {

		prop = new Properties();
		FileInputStream ip = new FileInputStream(propertyFileocation);
		prop.load(ip);
	} catch (FileNotFoundException e) {
		e.printStackTrace();
	} catch (IOException e) {
		e.printStackTrace();
	}
	return prop;
}


/*public static String UUID() {
	
	  int uid = (int) (Math.random() * 10000L);
		String guid = "";
			guid = String.valueOf(uid);
			//return guid;
			//return UUID() + UUID() + '-' + UUID() + '-' + UUID() + '-' + UUID() + '-' + UUID() + UUID() + UUID();
			return guid + guid + '-' + guid + '-' + guid + '-' + guid + '-' + guid + guid + guid;
		
  }*/



    
     public static String UUID() {
	
	  Random rnd = new Random();
	  int uid = 1000+ rnd.nextInt(10000-1000);
	  System.out.println(uid );
	  String guid =String.valueOf(uid);
	  System.out.println(guid );	
			return guid + guid + '-' + guid + '-' + guid + '-' + guid + '-' + guid + guid + guid;
		
  }

    Map<String, String> map = new HashMap<String, String>();
    public Map<String,String> headerValues(String XClientName,String XClientVersion, String ContentType )throws IOException
    {
    	String XClientSessionId = "WEB_v3.0_"+UUID();
		String XTrackingId = "WEB_v3.0_"+UUID();
		
		
		Map<String, String> map = new HashMap<String, String>();
		
		map.clear();
		System.out.println("Check point" );
    	if(XClientName.isEmpty()){ 
    		map.put("X-ClientName",XClientName);  }  
    		else{
    			map.put("X-ClientName",XClientName+UUID());}
    		
   	 	
   	 	if(XClientVersion.isEmpty()){
   	 		map.put("X-ClientVersion", XClientVersion); }
   	 		else{
   	 			map.put("X-ClientVersion", XClientVersion+UUID());}
   	 	
   	 if(ContentType.isEmpty()){
	 		map.put("Content-Type", ContentType); }
	 		else{
	 			map.put("Content-Type", ContentType+UUID());}
   	 
   	if(XClientSessionId.isEmpty()){
 		map.put("X-ClientSessionId", XClientSessionId); }
 		else{
 			map.put("X-ClientSessionId", XClientSessionId+UUID());}
   	
   	if(XClientSessionId.isEmpty()){
 		map.put("X-TrackingId", XTrackingId); }
 		else{
 			map.put("X-TrackingId", XTrackingId+UUID());}
   	
   	System.out.println("Check point2" );
   	 	
   	 	
	    
	    return map;
    }
}
	
	  
	
















