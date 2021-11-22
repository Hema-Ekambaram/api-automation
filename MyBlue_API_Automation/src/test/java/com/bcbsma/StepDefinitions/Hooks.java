package com.bcbsma.StepDefinitions;
import java.io.IOException;

import com.bcbsma.Utilities.CustomExtentReporter;
import com.bcbsma.Utilities.ReadConfig;
import com.bcbsma.Utilities.Utils;

import cucumber.api.Scenario;
import cucumber.api.java.After;
import cucumber.api.java.Before;

public class Hooks extends Utils {

	private static CustomExtentReporter customExtentReporter;
	private static boolean isReporterRunning;
	ScnContext cntxt;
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
		if(!isReporterRunning)
		{
			customExtentReporter = new CustomExtentReporter("./target\\TestExtentReport.html");
			isReporterRunning = true;
		}
	}
	
	@After
	public void afterTestRun(Scenario scenario) throws IOException
	{
	 if(scenario.isFailed())
	 {
		 System.out.println("TEST FAILED");
	 }
	 customExtentReporter.createTest(scenario);
	 customExtentReporter.writeToReport();
	 //ReadConfig.fis.close();
	 System.out.println("TEST RUN COMPLETED");
	 	
	}
}
