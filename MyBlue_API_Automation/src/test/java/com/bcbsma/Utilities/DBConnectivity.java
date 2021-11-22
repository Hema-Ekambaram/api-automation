package com.bcbsma.Utilities;

import java.io.File;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.Properties;





public class DBConnectivity extends Utils  {

	static Connection con;
	static Connection con1;
	public static String PROJECTPATH=System.getProperty("user.dir");
	
	
//Connection for ODS table
	public static Connection getConnection() throws SQLException{
		try{
			String dataBasePropertieslocation = PROJECTPATH + File.separator + "Properties" + File.separator + "Database.properties";
			Properties DatabaseProp = null;
			DatabaseProp = getreadProperty(dataBasePropertieslocation);
			String DatabaseURL = DatabaseProp.getProperty("QODSURL");
			String DatabaseDBUname = DatabaseProp.getProperty("QODSUSERNAME");
			String DatabaseDBPwd = DatabaseProp.getProperty("QODSPASSWORD");
			con=DriverManager.getConnection(DatabaseURL, DatabaseDBUname, DatabaseDBPwd);
			
		}
		

		catch(Exception e){
			
			
           // Reporter.log(e.getMessage());
			e.printStackTrace();
		}
		return con;
}
	//Connection for SD Event Logging table
	public static Connection logConnection(){
		try{
			String dataBasePropertieslocation = PROJECTPATH + File.separator + "Properties" + File.separator + "Database.properties";
			Properties DatabaseProp = null;
			DatabaseProp = getreadProperty(dataBasePropertieslocation);
			String DatabaseURL = DatabaseProp.getProperty("TSDUTIL_DBUrl");
			String DatabaseDBUname = DatabaseProp.getProperty("TSDUTIL_UserName");
			String DatabaseDBPwd = DatabaseProp.getProperty("TSDUTIL_Password");
			con=DriverManager.getConnection(DatabaseURL, DatabaseDBUname, DatabaseDBPwd);
		}	

		catch(Exception e){			
			
           // Reporter.log(e.getMessage());
			e.printStackTrace();
		}
		return con;
	}
}
