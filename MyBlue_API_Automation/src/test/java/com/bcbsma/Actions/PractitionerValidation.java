package com.bcbsma.Actions;

import java.io.IOException;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.ResultSetMetaData;
import java.util.ArrayList;
import java.util.List;

import com.bcbsma.Objects.Practitioner;
import com.bcbsma.Utilities.DBConnectivity;
import com.bcbsma.Utilities.ReadQuery;

import io.restassured.response.Response;

public class PractitionerValidation {
	
		
	public static ResultSetMetaData metaData=null;
//Method to fetch expected results - DB	
	public List<Practitioner> getPractionerExpectedResult(String qparam1, String qparam2, String qname) throws IOException{
		List<Practitioner> result = new ArrayList<Practitioner>();
	   	try{
			Connection conn= DBConnectivity.getConnection();
			PreparedStatement stmt = conn.prepareStatement(ReadQuery.readParamValue(qname),ResultSet.TYPE_SCROLL_INSENSITIVE,
	                ResultSet.CONCUR_READ_ONLY);
			stmt.setString(1,qparam1);
			if(qname.contains("PractitionerByName")) {
				stmt.setString(2,qparam2);
			}
			metaData=stmt.getMetaData();
			ResultSet rs=stmt.executeQuery();   
			int count=metaData.getColumnCount();
			System.out.println("Expected Result");
			int counter = 1;
			while(rs.next()) {
				Practitioner prac = new Practitioner();
				String providerNumber = rs.getString("PROVIDER_#");
				if (providerNumber!=null)
					prac.setProviderNumber(providerNumber);
				String NPI = rs.getString("NPI");
				if (NPI!=null)
					prac.setNPI(NPI);
				String Prefix = rs.getString("TITLE");
				if (Prefix!=null)
					prac.setPrefix(Prefix);
				String First_Name = rs.getString("FIRST_NAME");
				if (First_Name!=null)
					prac.setFirst_Name(First_Name);
				String Middle_Initial = rs.getString("MIDDLE_INITIAL");
				if (Middle_Initial!=null)
					prac.setMiddle_Initial(Middle_Initial);
				String Last_Name = rs.getString("LAST_NAME");
				if (Last_Name!=null)
					prac.setLast_Name(Last_Name);
				String NameText = rs.getString("NAMETEXT");
				if (NameText!=null ) {
					if(Middle_Initial!=null && First_Name!=null && Last_Name!=null) {
						prac.setNameText(NameText);
					}
					else if(Middle_Initial==null && First_Name==null && Last_Name==null) {						
						prac.setNameText("");			
						
					}
					else if(Middle_Initial==null && First_Name!=null && Last_Name!=null) {
						String name=First_Name+" "+Last_Name;
						prac.setNameText(name);
					}
					else if(First_Name==null && Middle_Initial!=null && Last_Name!=null) {
						String name=Middle_Initial+" "+Last_Name;
						prac.setNameText(name);
					}
					else if(Last_Name==null && First_Name!=null && Middle_Initial!=null) {
						String name=First_Name+" "+Middle_Initial;
						prac.setNameText(name);
					}
					else if(Middle_Initial==null && First_Name==null && Last_Name!=null) {
						String name=Last_Name;
						prac.setNameText(name);
					}
					else if(Middle_Initial==null && First_Name!=null && Last_Name==null) {
						String name=First_Name;
						prac.setNameText(name);
					}
					else if(Middle_Initial!=null && First_Name==null && Last_Name==null) {
						String name=Middle_Initial;
						prac.setNameText(name);
					}
					
				}	
				String Suffix = rs.getString("PRV_NAME_SUFFIX");
				if (Suffix!=null)
					prac.setSuffix(Suffix);
				String Gender = rs.getString("PRV_GENDER");
				if (Gender!=null) {
					prac.setGender(Gender);
					if(Gender.equalsIgnoreCase("F")) {
						prac.setGender("female");
					}
					else if(Gender.equalsIgnoreCase("M")) {
						prac.setGender("male");
					}
				}
				String Email = rs.getString("PRV_EMAIL_ADDR");
				if (Email!=null)
					prac.setEmail(Email);
				String PhoneNumber = rs.getString("PHONEVALUE");
				if (PhoneNumber!=null)
					prac.setPhoneNumber(PhoneNumber);
				String Address1 = rs.getString("ADDRESS_1");
				String Address2 = rs.getString("ADDRESS_2");
				
				//System.out.println("addr2: "+Address2);
				if (Address1==null) {
					Address1="";
				}
				else if(Address2==null) {
					Address2="";
				}
				String addr=Address1+Address2;
				prac.setAddress(addr);
				String City = rs.getString("CITY");
				if (City!=null)
					prac.setCity(City);
				String State = rs.getString("STATE");
				if (State!=null)
					prac.setState(State);
				String Zip = rs.getString("ZIP_5");
				if (Zip!=null)
					prac.setZip(Zip);
				String Language1 = rs.getString("LANGUAGE_SPOKEN1");
				if (Language1!=null)
					prac.setLanguage1(Language1);
				String Language2 = rs.getString("LANGUAGE_SPOKEN2");
				if (Language2!=null)
					prac.setLanguage2(Language2);
				String Language3 = rs.getString("LANGUAGE_SPOKEN3");
				if (Language3!=null)
					prac.setLanguage3(Language3);
				String Language4 = rs.getString("LANGUAGE_SPOKEN4");
				if (Language4!=null)
					prac.setLanguage4(Language4);
				String Language5 = rs.getString("LANGUAGE_SPOKEN5");
				if (Language5!=null)
					prac.setLanguage5(Language5);
				System.out.println(prac);
				result.add(prac);				
			}
	   	}      
   		catch(Exception e)
   		{
   			e.printStackTrace();
   		}
   		return result;
	}
/**
 * @return jsonPath
 */
public static io.restassured.path.json.JsonPath getJsonPathObject(String responseBodyString) {
	io.restassured.path.json.JsonPath js = new io.restassured.path.json.JsonPath(responseBodyString);
	return js;
}
		
//Method to fetch Actual results - JSON
	public List<Practitioner> getPractionerActualResult(Response resp) {
		io.restassured.path.json.JsonPath jresp=getJsonPathObject(resp.asString());
		int count2 = jresp.getList("practitioners").size();
		List<Practitioner> actualresult = new ArrayList<Practitioner>();
		System.out.println("Actual Results");
		for (int i=0;i<count2;i++){
			Practitioner prac = new Practitioner();
			try{
			String providerNumber = jresp.getString("practitioners["+i+"].providerNumber");
			if (providerNumber!=null)
				prac.setProviderNumber(providerNumber);
			} catch (Exception e){}
			try{
			String NPI = jresp.getString("practitioners["+i+"].nationalProviderIdentifier");
			if (NPI!=null)
				prac.setNPI(NPI);
			}catch (Exception e){}
			try{
			String Prefix = jresp.getString("practitioners["+i+"].name[0].prefix[0]");
			if (Prefix!=null)
				prac.setPrefix(Prefix);
			} catch (Exception e){}
			try{
			String First_Name = jresp.getString("practitioners["+i+"].name[0].given[0]");
			if (First_Name!=null)
				prac.setFirst_Name(First_Name);
			} catch (Exception e){}
			try{
			String Middle_Initial = jresp.getString("practitioners["+i+"].name[0].given[1]");
			if (Middle_Initial!=null)
				prac.setMiddle_Initial(Middle_Initial);
			} catch (Exception e){}
			try{
			String Last_Name = jresp.getString("practitioners["+i+"].name[0].family");
			if (Last_Name!=null)
				prac.setLast_Name(Last_Name);
			} catch (Exception e){}
			try{
			String NameText = jresp.getString("practitioners["+i+"].name[0].text");
			if (NameText!=null)
				prac.setNameText(NameText);
			else
				prac.setNameText("");
			} catch (Exception e){}
			try{
			String Suffix = jresp.getString("practitioners["+i+"].name[0].suffix[0]");
			if (Suffix!=null)
				prac.setSuffix(Suffix);
			} catch (Exception e){}
			try{
			String Gender = jresp.getString("practitioners["+i+"].gender");
			if (Gender!=null)
				prac.setGender(Gender);
			} catch (Exception e){}
			try{
			String Email = jresp.getString("practitioners["+i+"].email[0].value");
			if (Email!=null)
				prac.setEmail(Email);
			} catch (Exception e){}
			try{
			String PhoneNumber = jresp.getString("practitioners["+i+"].phone[0].value");
			if (PhoneNumber!=null)
				prac.setPhoneNumber(PhoneNumber);
			} catch (Exception e){}
			try{
			String Address1 = jresp.getString("practitioners["+i+"].address[0].line[0]");
			String Address2 = jresp.getString("practitioners["+i+"].address[0].line[1]");
			if (Address1 == null)
					Address1="";
			if (Address2 == null)
					Address2="";
			String addr=Address1+Address2;
			prac.setAddress(addr);
			} catch (Exception e){}
			try{
			String City = jresp.getString("practitioners["+i+"].address[0].city");
			if (City!=null)
				prac.setCity(City);
			} catch (Exception e){}
			try{
			String State = jresp.getString("practitioners["+i+"].address[0].state");
			if (State!=null)
				prac.setState(State);
			} catch (Exception e){}
			String Zip = jresp.getString("practitioners["+i+"].address[0].postalCode");
			try{
			if (Zip!=null)
				prac.setZip(Zip);
			} catch (Exception e){}
			try{
			String Language1 = jresp.getString("practitioners["+i+"].communication[0].language");
			if (Language1!=null)
				prac.setLanguage1(Language1);
			} catch (Exception e){}
			try{
			String Language2 = jresp.getString("practitioners["+i+"].communication[1].language");
			if (Language2!=null)
				prac.setLanguage2(Language2);
			} catch (Exception e){}
			try{
			String Language3 = jresp.getString("practitioners["+i+"].communication[2].language");
			if (Language3!=null)
				prac.setLanguage3(Language3);
			} catch (Exception e){}
			try{
			String Language4 = jresp.getString("practitioners["+i+"].communication[3].language");
			if (Language4!=null)
				prac.setLanguage4(Language4);
			} catch (Exception e){}
			try{
			String Language5 = jresp.getString("practitioners["+i+"].communication[4].language");
			if (Language5!=null)
				prac.setLanguage5(Language5);
			} catch (Exception e){}
			System.out.println(prac);
			actualresult.add(prac);
		}		

		return actualresult;
	}

//Validation of JSON against source		
	public List<Practitioner> practitionerDbValidation(List<Practitioner> expectedResult,
			List<Practitioner> actualResult) {
		// TODO Auto-generated method stub
		List<Practitioner> DB_Results = expectedResult;
		List<Practitioner> Resp_Results = actualResult;
		List<Practitioner> validated_Records = new ArrayList<Practitioner>();
		for(Practitioner p:Resp_Results) {
			if(DB_Results.contains(p)) {
				DB_Results.remove(p);
				validated_Records.add(p);
			}
			else {
				System.out.println("Unmatched Record ");
				System.out.println(p.toString());
			}
			
		}
		return validated_Records;
	}
}
