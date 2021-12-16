package com.bcbsma.Utilities;

import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;

import com.aventstack.extentreports.ExtentReports;
import com.aventstack.extentreports.ExtentTest;
import com.aventstack.extentreports.markuputils.ExtentColor;
import com.aventstack.extentreports.markuputils.MarkupHelper;
import com.aventstack.extentreports.reporter.ExtentSparkReporter;
import com.aventstack.extentreports.reporter.configuration.Theme;

import cucumber.api.Scenario;

public class extentReporting {
	
	public static ExtentSparkReporter htmlreporter;
	public static ExtentReports extent;
	static ExtentTest test;
	public String testName;
	public String testScn;
	
	public extentReporting(String reportLocation) 
	{
		if(extent==null)
		{
			String timestamp=new SimpleDateFormat("dd.MM.yyyy_HH.mm.ss").format(new Date());
			htmlreporter=new ExtentSparkReporter(reportLocation+timestamp+".html");
			
			extent = new ExtentReports();
			extent.attachReporter(htmlreporter);
			extent.setSystemInfo("Testername", "MyblueQA");
			
			htmlreporter.config().setDocumentTitle("Cucumber API Report");
			htmlreporter.config().setReportName("Cucumber API Execution Report");
			htmlreporter.config().setTheme(Theme.DARK);
		}
	//	return extent;
	}
	
	private String getScenarioTitle(Scenario scenario)
	{
		return scenario.getName().replaceAll(" ","");
	}
	
	public void createTest(Scenario scenario)
	{
		
		if(scenario != null)
		{
			 testName = getScenarioTitle(scenario);	
			 testScn=testName.replaceAll("([^_])([A-Z])", "$1 $2"); 
			
				test=extentReporting.extent.createTest(testScn,testScn);
			
			}	
				
	}
	
	public static ExtentTest getTest()
	{
		return test;
	
	}
	
	public void writeToReport()
	{
		if(extent != null)
		{
			extent.flush();
		}
		
	}
	
	/*public static ExtentReports getInstance()
	{
		if(extent == null)
		{
			getExtentInstance();
		}
		return extent;
	}*/

	}

