package com.bcbsma.Utilities;

import java.io.File;
import java.lang.reflect.Field;
import java.util.List;
import java.util.stream.Collectors;

import com.aventstack.extentreports.AnalysisStrategy;
import com.aventstack.extentreports.ExtentReports;
import com.aventstack.extentreports.reporter.ExtentHtmlReporter;
import com.aventstack.extentreports.reporter.configuration.Theme;
import com.relevantcodes.extentreports.ExtentTest;

import cucumber.api.Scenario;
import gherkin.formatter.model.Result;


@SuppressWarnings("deprecation")
public class CustomExtentReporter {
	
	
	private ExtentHtmlReporter extentHtmlReporter;
	private ExtentReports extentReports;
	public static ExtentTest test;
	
	public CustomExtentReporter(String reportLocation)
	{
		extentHtmlReporter = new ExtentHtmlReporter(new File(reportLocation));
		extentHtmlReporter.config().enableTimeline(true);
		extentHtmlReporter.config().setTheme(Theme.DARK);
		extentHtmlReporter.config().setReportName("Cucumber API Execution Report");
		extentReports = new ExtentReports();
		extentReports.setAnalysisStrategy(AnalysisStrategy.TEST);
		extentReports.attachReporter(extentHtmlReporter);
	}
	
	public void createTest(Scenario scenario)
	{
		if(scenario != null)
		{
			String testName = getScenarioTitle(scenario);			
			switch(scenario.getStatus())
			{
			case "passed":
				extentReports.createTest(testName).pass("Passed");
				break;
				
			case "failed":
				String errorMsg = getErrorMessage(scenario);
				extentReports.createTest(testName).fail(errorMsg);
				break;
				
		    default:
		    	extentReports.createTest(testName).skip("Skipped");
		    	
			}	
				
		}
	}
	
	@SuppressWarnings("unchecked")
	private String getErrorMessage(Scenario scenario)
	{
		List<Result> testResultList = null;
		List<Result> failedStepList = null;
		
		try {
			 Field stepResults = scenario.getClass().getDeclaredField("stepResults");
			 stepResults.setAccessible(true);
			 testResultList = (List<Result>)stepResults.get(scenario);
		} catch (NoSuchFieldException | SecurityException | IllegalArgumentException | IllegalAccessException e) {
			e.printStackTrace();
		}
		if(testResultList != null && !testResultList.isEmpty()){
			failedStepList = testResultList.stream().filter((x) ->{
				return x.getErrorMessage() != null;
			}).collect(Collectors.toList());
		}
		
		if(failedStepList != null && !failedStepList.isEmpty()){
			return failedStepList.get(0).getErrorMessage();
		}
		return "";
	}	
	
	private String getScenarioTitle(Scenario scenario)
	{
		return scenario.getName().replaceAll(" ","");
	}
	
	public void writeToReport()
	{
		if(extentReports != null)
		{
			extentReports.flush();
		}
		
	}
	

	 
		


} 
