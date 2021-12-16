package com.bcbsma.StepDefinitions;
import java.io.IOException;

import com.bcbsma.Utilities.extentReporting;
import com.bcbsma.Utilities.extentTestManager;
import com.aventstack.extentreports.ExtentReports;
import com.bcbsma.Utilities.ReadConfig;
import com.bcbsma.Utilities.Utils;

import cucumber.api.Scenario;
import cucumber.api.java.After;
import cucumber.api.java.Before;


public class Hooks extends Utils {

	private static extentReporting extentReporting;
	private static boolean isReporterRunning;
	ScnContext cntxt;
	static ExtentReports extent;
	Scenario scn;
	
	public Hooks(ScnContext cntxt)
	{
		this.cntxt = cntxt;
	}
	
	@Before
	public void beforeScenario(Scenario scenario)
	{
		cntxt.scn = scenario;
		scn = scenario;
		System.out.println();
	
	//	extent=com.bcbsma.Utilities.extentReporting.getInstance();
	//	extentTestManager.createTest(testscenario, testscenario);
		
		if(!isReporterRunning)
		{
			extentReporting = new extentReporting("./MyBlue API Execution Report\\TestExtentReport-");
			isReporterRunning = true;
		}
		extentReporting.createTest(scenario);
	}
	
	@After
	public void afterTestRun(Scenario scenario) throws IOException
	{
	 if(scenario.isFailed())
	 {
		 System.out.println("TEST FAILED");
	 }
	// extentReporting.createTest(scenario);
	   extentReporting.writeToReport();
	 //ReadConfig.fis.close();
	 System.out.println("TEST RUN COMPLETED Successfully");
	// com.bcbsma.Utilities.extentReporting().flush();
	 	
	}
}
