package com.bcbsma.CucumberOptions;

import org.junit.runner.RunWith;
import cucumber.api.junit.Cucumber;
import cucumber.api.CucumberOptions;

@RunWith(Cucumber.class)

@CucumberOptions(features="src/test/java/com/bcbsma/Features/FindADoctor.feature",
glue={"helpers","com.bcbsma.StepDefinitions"})
                
public class TestRunnerFAD {

}

