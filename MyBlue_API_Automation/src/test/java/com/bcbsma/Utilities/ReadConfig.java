package com.bcbsma.Utilities;

import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.util.Properties;

public class ReadConfig {
	
	static Properties pro;
	public static FileInputStream fis;
	
	public static String readParamValue(String key) throws IOException
	{
		
		String value = null;
		try
		{
			fis = new FileInputStream(new File("Configuration/Config.properties"));
			pro = new Properties();
			pro.load(fis);
			value = pro.getProperty(key);
		}
		catch (Exception e)
		{
			System.out.println(e.getMessage());
		}
		
		return value;
	}
	
	public static String readParamkey(String Key) throws IOException
	{
		
		String Keyvalue = null;
		try
		{
			fis = new FileInputStream(new File("Configuration/Config.properties"));
			pro = new Properties();
			pro.load(fis);
			Keyvalue = pro.get(Key).toString();
		}
		catch (Exception e)
		{
			System.out.println(e.getMessage());
		}
		
		return Keyvalue;
	}

}
