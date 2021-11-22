$(document).ready(function() {var formatter = new CucumberHTML.DOMFormatter($('.cucumber-report'));formatter.uri("NASCO.feature");
formatter.feature({
  "line": 1,
  "name": "Nasco Eligiblity Validation",
  "description": "",
  "id": "nasco-eligiblity-validation",
  "keyword": "Feature"
});
formatter.scenarioOutline({
  "comments": [
    {
      "line": 2,
      "value": "#API Description: {Description about API functionality}"
    },
    {
      "line": 4,
      "value": "#Basic Success Scenarios with combinations of request parameters - subscribernumber, groupnumber, firstname, lastname, DOB"
    }
  ],
  "line": 6,
  "name": "NASCO Eligibility Basic Success response Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-basic-success-response-validation",
  "type": "scenario_outline",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 5,
      "name": "@Smoke"
    },
    {
      "line": 5,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 7,
  "name": "Nasco Eligiblity request with \"\u003cParameter#1\u003e\" , \"\u003cParameter#2\u003e\" , \"\u003cParameter#3\u003e\" , \"\u003cParameter#4\u003e\" , \"\u003cParameter#5\u003e\"",
  "keyword": "Given "
});
formatter.step({
  "line": 8,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 9,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 10,
  "name": "status result should be \"0\"",
  "keyword": "And "
});
formatter.step({
  "line": 11,
  "name": "response contains nascoEligiblity",
  "keyword": "And "
});
formatter.examples({
  "line": 13,
  "name": "",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-basic-success-response-validation;",
  "rows": [
    {
      "cells": [
        "Parameter#1",
        "Parameter#2",
        "Parameter#3",
        "Parameter#4",
        "Parameter#5"
      ],
      "line": 14,
      "id": "nasco-eligiblity-validation;nasco-eligibility-basic-success-response-validation;;1"
    },
    {
      "cells": [
        "700936812",
        "002311111",
        "GENEVA",
        "JONES",
        "1969-12-12"
      ],
      "line": 15,
      "id": "nasco-eligiblity-validation;nasco-eligibility-basic-success-response-validation;;2"
    },
    {
      "cells": [
        "050852139",
        "521313422",
        "JOHN",
        "OOPONE",
        "1956-01-01"
      ],
      "line": 16,
      "id": "nasco-eligiblity-validation;nasco-eligibility-basic-success-response-validation;;3"
    }
  ],
  "keyword": "Examples"
});
formatter.before({
  "duration": 5641873000,
  "status": "passed"
});
formatter.scenario({
  "line": 15,
  "name": "NASCO Eligibility Basic Success response Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-basic-success-response-validation;;2",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 5,
      "name": "@Smoke"
    },
    {
      "line": 5,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 7,
  "name": "Nasco Eligiblity request with \"700936812\" , \"002311111\" , \"GENEVA\" , \"JONES\" , \"1969-12-12\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 8,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 9,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 10,
  "name": "status result should be \"0\"",
  "keyword": "And "
});
formatter.step({
  "line": 11,
  "name": "response contains nascoEligiblity",
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "700936812",
      "offset": 31
    },
    {
      "val": "002311111",
      "offset": 45
    },
    {
      "val": "GENEVA",
      "offset": 59
    },
    {
      "val": "JONES",
      "offset": 70
    },
    {
      "val": "1969-12-12",
      "offset": 80
    }
  ],
  "location": "NascoEligiblityStepDefinition.nasco_Eligiblity_request_with(String,String,String,String,String)"
});
formatter.result({
  "duration": 9426928300,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "duration": 4760080500,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "duration": 4506000,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "0",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "duration": 2004419700,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_contains_nascoEligiblity()"
});
formatter.result({
  "duration": 33095000,
  "status": "passed"
});
formatter.after({
  "duration": 1973770400,
  "status": "passed"
});
formatter.before({
  "duration": 152600,
  "status": "passed"
});
formatter.scenario({
  "line": 16,
  "name": "NASCO Eligibility Basic Success response Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-basic-success-response-validation;;3",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 5,
      "name": "@Smoke"
    },
    {
      "line": 5,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 7,
  "name": "Nasco Eligiblity request with \"050852139\" , \"521313422\" , \"JOHN\" , \"OOPONE\" , \"1956-01-01\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 8,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 9,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 10,
  "name": "status result should be \"0\"",
  "keyword": "And "
});
formatter.step({
  "line": 11,
  "name": "response contains nascoEligiblity",
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "050852139",
      "offset": 31
    },
    {
      "val": "521313422",
      "offset": 45
    },
    {
      "val": "JOHN",
      "offset": 59
    },
    {
      "val": "OOPONE",
      "offset": 68
    },
    {
      "val": "1956-01-01",
      "offset": 79
    }
  ],
  "location": "NascoEligiblityStepDefinition.nasco_Eligiblity_request_with(String,String,String,String,String)"
});
formatter.result({
  "duration": 30188100,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "duration": 165502600,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "duration": 89800,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "0",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "duration": 18727500,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_contains_nascoEligiblity()"
});
formatter.result({
  "duration": 24184500,
  "status": "passed"
});
formatter.after({
  "duration": 111288600,
  "status": "passed"
});
formatter.scenarioOutline({
  "comments": [
    {
      "line": 20,
      "value": "#Comprehensive Success Scenarios with validation against source"
    }
  ],
  "line": 22,
  "name": "NASCO Eligibility Detailed Success response Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-detailed-success-response-validation",
  "type": "scenario_outline",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 21,
      "name": "@Functional"
    },
    {
      "line": 21,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 23,
  "name": "Nasco Eligiblity request with \"\u003cParameter#1\u003e\" , \"\u003cParameter#2\u003e\" , \"\u003cParameter#3\u003e\" , \"\u003cParameter#4\u003e\" , \"\u003cParameter#5\u003e\"",
  "keyword": "Given "
});
formatter.step({
  "line": 24,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 25,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 26,
  "name": "status result should be \"0\"",
  "keyword": "And "
});
formatter.step({
  "line": 27,
  "name": "API response fields validation against DB",
  "keyword": "And "
});
formatter.examples({
  "line": 29,
  "name": "",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-detailed-success-response-validation;",
  "rows": [
    {
      "cells": [
        "Parameter#1",
        "Parameter#2",
        "Parameter#3",
        "Parameter#4",
        "Parameter#5"
      ],
      "line": 30,
      "id": "nasco-eligiblity-validation;nasco-eligibility-detailed-success-response-validation;;1"
    },
    {
      "cells": [
        "700936812",
        "002311111",
        "GENEVA",
        "JONES",
        "1969-12-12"
      ],
      "line": 31,
      "id": "nasco-eligiblity-validation;nasco-eligibility-detailed-success-response-validation;;2"
    },
    {
      "cells": [
        "050745419",
        "",
        "MICHEL",
        "BARTLETT",
        "1961-01-01"
      ],
      "line": 32,
      "id": "nasco-eligiblity-validation;nasco-eligibility-detailed-success-response-validation;;3"
    },
    {
      "cells": [
        "050852139",
        "521313422",
        "JOHN",
        "OOPONE",
        "1956-01-01"
      ],
      "line": 33,
      "id": "nasco-eligiblity-validation;nasco-eligibility-detailed-success-response-validation;;4"
    },
    {
      "cells": [
        "700936811",
        "002311111",
        "STEVEN",
        "PRIO",
        "1980-06-06"
      ],
      "line": 34,
      "id": "nasco-eligiblity-validation;nasco-eligibility-detailed-success-response-validation;;5"
    },
    {
      "cells": [
        "050128753",
        "002336588",
        "KERRY",
        "ADAM",
        "1960-01-01"
      ],
      "line": 35,
      "id": "nasco-eligiblity-validation;nasco-eligibility-detailed-success-response-validation;;6"
    },
    {
      "cells": [
        "050128753",
        "",
        "KERRY",
        "ADAM",
        "1960-01-01"
      ],
      "line": 36,
      "id": "nasco-eligiblity-validation;nasco-eligibility-detailed-success-response-validation;;7"
    },
    {
      "cells": [
        "050131115",
        "511302170",
        "ARJUN",
        "TENDULKAR",
        "2000-01-01"
      ],
      "line": 37,
      "id": "nasco-eligiblity-validation;nasco-eligibility-detailed-success-response-validation;;8"
    },
    {
      "cells": [
        "050131115",
        "511302170",
        "ANJALI",
        "TENDULKAR",
        "1968-01-01"
      ],
      "line": 38,
      "id": "nasco-eligiblity-validation;nasco-eligibility-detailed-success-response-validation;;9"
    }
  ],
  "keyword": "Examples"
});
formatter.before({
  "duration": 177300,
  "status": "passed"
});
formatter.scenario({
  "line": 31,
  "name": "NASCO Eligibility Detailed Success response Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-detailed-success-response-validation;;2",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 21,
      "name": "@Functional"
    },
    {
      "line": 21,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 23,
  "name": "Nasco Eligiblity request with \"700936812\" , \"002311111\" , \"GENEVA\" , \"JONES\" , \"1969-12-12\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 24,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 25,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 26,
  "name": "status result should be \"0\"",
  "keyword": "And "
});
formatter.step({
  "line": 27,
  "name": "API response fields validation against DB",
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "700936812",
      "offset": 31
    },
    {
      "val": "002311111",
      "offset": 45
    },
    {
      "val": "GENEVA",
      "offset": 59
    },
    {
      "val": "JONES",
      "offset": 70
    },
    {
      "val": "1969-12-12",
      "offset": 80
    }
  ],
  "location": "NascoEligiblityStepDefinition.nasco_Eligiblity_request_with(String,String,String,String,String)"
});
formatter.result({
  "duration": 14914800,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "duration": 134066300,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "duration": 92200,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "0",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "duration": 17939900,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.api_response_fields_validation_against_DB()"
});
formatter.result({
  "duration": 4164174200,
  "status": "passed"
});
formatter.after({
  "duration": 138501500,
  "status": "passed"
});
formatter.before({
  "duration": 161700,
  "status": "passed"
});
formatter.scenario({
  "line": 32,
  "name": "NASCO Eligibility Detailed Success response Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-detailed-success-response-validation;;3",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 21,
      "name": "@Functional"
    },
    {
      "line": 21,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 23,
  "name": "Nasco Eligiblity request with \"050745419\" , \"\" , \"MICHEL\" , \"BARTLETT\" , \"1961-01-01\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 24,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 25,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 26,
  "name": "status result should be \"0\"",
  "keyword": "And "
});
formatter.step({
  "line": 27,
  "name": "API response fields validation against DB",
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "050745419",
      "offset": 31
    },
    {
      "val": "",
      "offset": 45
    },
    {
      "val": "MICHEL",
      "offset": 50
    },
    {
      "val": "BARTLETT",
      "offset": 61
    },
    {
      "val": "1961-01-01",
      "offset": 74
    }
  ],
  "location": "NascoEligiblityStepDefinition.nasco_Eligiblity_request_with(String,String,String,String,String)"
});
formatter.result({
  "duration": 18447800,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "duration": 100859000,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "duration": 99200,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "0",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "duration": 33596300,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.api_response_fields_validation_against_DB()"
});
formatter.result({
  "duration": 128792900,
  "status": "passed"
});
formatter.after({
  "duration": 91514800,
  "status": "passed"
});
formatter.before({
  "duration": 86400,
  "status": "passed"
});
formatter.scenario({
  "line": 33,
  "name": "NASCO Eligibility Detailed Success response Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-detailed-success-response-validation;;4",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 21,
      "name": "@Functional"
    },
    {
      "line": 21,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 23,
  "name": "Nasco Eligiblity request with \"050852139\" , \"521313422\" , \"JOHN\" , \"OOPONE\" , \"1956-01-01\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 24,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 25,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 26,
  "name": "status result should be \"0\"",
  "keyword": "And "
});
formatter.step({
  "line": 27,
  "name": "API response fields validation against DB",
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "050852139",
      "offset": 31
    },
    {
      "val": "521313422",
      "offset": 45
    },
    {
      "val": "JOHN",
      "offset": 59
    },
    {
      "val": "OOPONE",
      "offset": 68
    },
    {
      "val": "1956-01-01",
      "offset": 79
    }
  ],
  "location": "NascoEligiblityStepDefinition.nasco_Eligiblity_request_with(String,String,String,String,String)"
});
formatter.result({
  "duration": 12172900,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "duration": 121172800,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "duration": 77700,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "0",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "duration": 17810100,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.api_response_fields_validation_against_DB()"
});
formatter.result({
  "duration": 132843600,
  "status": "passed"
});
formatter.after({
  "duration": 110039300,
  "status": "passed"
});
formatter.before({
  "duration": 229500,
  "status": "passed"
});
formatter.scenario({
  "line": 34,
  "name": "NASCO Eligibility Detailed Success response Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-detailed-success-response-validation;;5",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 21,
      "name": "@Functional"
    },
    {
      "line": 21,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 23,
  "name": "Nasco Eligiblity request with \"700936811\" , \"002311111\" , \"STEVEN\" , \"PRIO\" , \"1980-06-06\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 24,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 25,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 26,
  "name": "status result should be \"0\"",
  "keyword": "And "
});
formatter.step({
  "line": 27,
  "name": "API response fields validation against DB",
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "700936811",
      "offset": 31
    },
    {
      "val": "002311111",
      "offset": 45
    },
    {
      "val": "STEVEN",
      "offset": 59
    },
    {
      "val": "PRIO",
      "offset": 70
    },
    {
      "val": "1980-06-06",
      "offset": 79
    }
  ],
  "location": "NascoEligiblityStepDefinition.nasco_Eligiblity_request_with(String,String,String,String,String)"
});
formatter.result({
  "duration": 14908000,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "duration": 238579800,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "duration": 102200,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "0",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "duration": 21151000,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.api_response_fields_validation_against_DB()"
});
formatter.result({
  "duration": 122223700,
  "status": "passed"
});
formatter.after({
  "duration": 85398900,
  "status": "passed"
});
formatter.before({
  "duration": 118500,
  "status": "passed"
});
formatter.scenario({
  "line": 35,
  "name": "NASCO Eligibility Detailed Success response Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-detailed-success-response-validation;;6",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 21,
      "name": "@Functional"
    },
    {
      "line": 21,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 23,
  "name": "Nasco Eligiblity request with \"050128753\" , \"002336588\" , \"KERRY\" , \"ADAM\" , \"1960-01-01\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 24,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 25,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 26,
  "name": "status result should be \"0\"",
  "keyword": "And "
});
formatter.step({
  "line": 27,
  "name": "API response fields validation against DB",
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "050128753",
      "offset": 31
    },
    {
      "val": "002336588",
      "offset": 45
    },
    {
      "val": "KERRY",
      "offset": 59
    },
    {
      "val": "ADAM",
      "offset": 69
    },
    {
      "val": "1960-01-01",
      "offset": 78
    }
  ],
  "location": "NascoEligiblityStepDefinition.nasco_Eligiblity_request_with(String,String,String,String,String)"
});
formatter.result({
  "duration": 19856700,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "duration": 154123400,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "duration": 86200,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "0",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "duration": 21958400,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.api_response_fields_validation_against_DB()"
});
formatter.result({
  "duration": 123537300,
  "status": "passed"
});
formatter.after({
  "duration": 133957000,
  "status": "passed"
});
formatter.before({
  "duration": 146300,
  "status": "passed"
});
formatter.scenario({
  "line": 36,
  "name": "NASCO Eligibility Detailed Success response Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-detailed-success-response-validation;;7",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 21,
      "name": "@Functional"
    },
    {
      "line": 21,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 23,
  "name": "Nasco Eligiblity request with \"050128753\" , \"\" , \"KERRY\" , \"ADAM\" , \"1960-01-01\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 24,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 25,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 26,
  "name": "status result should be \"0\"",
  "keyword": "And "
});
formatter.step({
  "line": 27,
  "name": "API response fields validation against DB",
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "050128753",
      "offset": 31
    },
    {
      "val": "",
      "offset": 45
    },
    {
      "val": "KERRY",
      "offset": 50
    },
    {
      "val": "ADAM",
      "offset": 60
    },
    {
      "val": "1960-01-01",
      "offset": 69
    }
  ],
  "location": "NascoEligiblityStepDefinition.nasco_Eligiblity_request_with(String,String,String,String,String)"
});
formatter.result({
  "duration": 26446600,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "duration": 165027700,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "duration": 92700,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "0",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "duration": 24821500,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.api_response_fields_validation_against_DB()"
});
formatter.result({
  "duration": 123694800,
  "status": "passed"
});
formatter.after({
  "duration": 86335600,
  "status": "passed"
});
formatter.before({
  "duration": 82100,
  "status": "passed"
});
formatter.scenario({
  "line": 37,
  "name": "NASCO Eligibility Detailed Success response Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-detailed-success-response-validation;;8",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 21,
      "name": "@Functional"
    },
    {
      "line": 21,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 23,
  "name": "Nasco Eligiblity request with \"050131115\" , \"511302170\" , \"ARJUN\" , \"TENDULKAR\" , \"2000-01-01\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 24,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 25,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 26,
  "name": "status result should be \"0\"",
  "keyword": "And "
});
formatter.step({
  "line": 27,
  "name": "API response fields validation against DB",
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "050131115",
      "offset": 31
    },
    {
      "val": "511302170",
      "offset": 45
    },
    {
      "val": "ARJUN",
      "offset": 59
    },
    {
      "val": "TENDULKAR",
      "offset": 69
    },
    {
      "val": "2000-01-01",
      "offset": 83
    }
  ],
  "location": "NascoEligiblityStepDefinition.nasco_Eligiblity_request_with(String,String,String,String,String)"
});
formatter.result({
  "duration": 19117900,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "duration": 72936700,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "duration": 89200,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "0",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "duration": 17385600,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.api_response_fields_validation_against_DB()"
});
formatter.result({
  "duration": 123041300,
  "status": "passed"
});
formatter.after({
  "duration": 89076100,
  "status": "passed"
});
formatter.before({
  "duration": 76500,
  "status": "passed"
});
formatter.scenario({
  "line": 38,
  "name": "NASCO Eligibility Detailed Success response Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-detailed-success-response-validation;;9",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 21,
      "name": "@Functional"
    },
    {
      "line": 21,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 23,
  "name": "Nasco Eligiblity request with \"050131115\" , \"511302170\" , \"ANJALI\" , \"TENDULKAR\" , \"1968-01-01\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 24,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 25,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 26,
  "name": "status result should be \"0\"",
  "keyword": "And "
});
formatter.step({
  "line": 27,
  "name": "API response fields validation against DB",
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "050131115",
      "offset": 31
    },
    {
      "val": "511302170",
      "offset": 45
    },
    {
      "val": "ANJALI",
      "offset": 59
    },
    {
      "val": "TENDULKAR",
      "offset": 70
    },
    {
      "val": "1968-01-01",
      "offset": 84
    }
  ],
  "location": "NascoEligiblityStepDefinition.nasco_Eligiblity_request_with(String,String,String,String,String)"
});
formatter.result({
  "duration": 11796800,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "duration": 105448500,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "duration": 85700,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "0",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "duration": 17076800,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.api_response_fields_validation_against_DB()"
});
formatter.result({
  "duration": 106308000,
  "status": "passed"
});
formatter.after({
  "duration": 83691400,
  "status": "passed"
});
formatter.scenarioOutline({
  "comments": [
    {
      "line": 40,
      "value": "#Validation for Error Scenarios with Null and Invalid parameters"
    }
  ],
  "line": 42,
  "name": "NASCO Eligibility Error response Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-error-response-validation",
  "type": "scenario_outline",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 41,
      "name": "@Error"
    },
    {
      "line": 41,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 43,
  "name": "Nasco Eligiblity request with \"\u003cParameter#1\u003e\" , \"\u003cParameter#2\u003e\" , \"\u003cParameter#3\u003e\" , \"\u003cParameter#4\u003e\" , \"\u003cParameter#5\u003e\"",
  "keyword": "Given "
});
formatter.step({
  "line": 44,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 45,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 46,
  "name": "status result should be \"-1\"",
  "keyword": "And "
});
formatter.step({
  "line": 47,
  "name": "Errorcode is \"\u003cerrorcode\u003e\"",
  "keyword": "And "
});
formatter.step({
  "line": 48,
  "name": "Errormessage is \"\u003cerrormessage\u003e\"",
  "keyword": "And "
});
formatter.examples({
  "line": 50,
  "name": "",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-error-response-validation;",
  "rows": [
    {
      "cells": [
        "Parameter#1",
        "Parameter#2",
        "Parameter#3",
        "Parameter#4",
        "Parameter#5",
        "errorcode",
        "errormessage"
      ],
      "line": 51,
      "id": "nasco-eligiblity-validation;nasco-eligibility-error-response-validation;;1"
    },
    {
      "cells": [
        "050131115",
        "521309706",
        "ANJALI",
        "TENDULKAR",
        "1968-01-01",
        "00002",
        "00001 - Message processing failed. No rows returned from the database for SubscriberNumber: 050131115"
      ],
      "line": 52,
      "id": "nasco-eligiblity-validation;nasco-eligibility-error-response-validation;;2"
    },
    {
      "cells": [
        "0501311150000",
        "511302170",
        "ANJALI",
        "TENDULKAR",
        "1968-01-01",
        "10020",
        "Message processing failed. Subscriber number should be of length 9 bytes."
      ],
      "line": 53,
      "id": "nasco-eligiblity-validation;nasco-eligibility-error-response-validation;;3"
    },
    {
      "cells": [
        "",
        "511302170",
        "ANJALI",
        "TENDULKAR",
        "1968-01-01",
        "10020",
        "Input parameter is invalid/empty"
      ],
      "line": 54,
      "id": "nasco-eligiblity-validation;nasco-eligibility-error-response-validation;;4"
    },
    {
      "cells": [
        "050131115",
        "511302170",
        "",
        "TENDULKAR",
        "1968-01-01",
        "10020",
        "Input parameter is invalid/empty"
      ],
      "line": 55,
      "id": "nasco-eligiblity-validation;nasco-eligibility-error-response-validation;;5"
    },
    {
      "cells": [
        "050131115",
        "511302170",
        "ANJALI",
        "",
        "1968-01-01",
        "10020",
        "Input parameter is invalid/empty"
      ],
      "line": 56,
      "id": "nasco-eligiblity-validation;nasco-eligibility-error-response-validation;;6"
    },
    {
      "cells": [
        "050131115",
        "511302170",
        "ANJALI",
        "TENDULKAR",
        "",
        "10020",
        "Input parameter is invalid/empty"
      ],
      "line": 57,
      "id": "nasco-eligiblity-validation;nasco-eligibility-error-response-validation;;7"
    },
    {
      "cells": [
        "050131115",
        "511302170",
        "PRIYA",
        "SHARMA",
        "1968-01-01",
        "00002",
        "00001 - Message processing failed. No rows returned from the database for SubscriberNumber: 050131115"
      ],
      "line": 58,
      "id": "nasco-eligiblity-validation;nasco-eligibility-error-response-validation;;8"
    },
    {
      "cells": [
        "050852139",
        "002311111",
        "GENEV@",
        "JONES",
        "1969-12-12",
        "00002",
        "00001 - Message processing failed. No rows returned from the database for SubscriberNumber: 050852139"
      ],
      "line": 59,
      "id": "nasco-eligiblity-validation;nasco-eligibility-error-response-validation;;9"
    },
    {
      "cells": [
        "700936812",
        "002311111",
        "GENEVA",
        "JONE$$",
        "1969-12-12",
        "00002",
        "00001 - Message processing failed. No rows returned from the database for SubscriberNumber: 700936812"
      ],
      "line": 60,
      "id": "nasco-eligiblity-validation;nasco-eligibility-error-response-validation;;10"
    },
    {
      "cells": [
        "700936812",
        "002311111",
        "GENEVA",
        "JONES",
        "1969-15-12",
        "10020",
        "Input parameter dateOfBirth is in invalid format"
      ],
      "line": 61,
      "id": "nasco-eligiblity-validation;nasco-eligibility-error-response-validation;;11"
    }
  ],
  "keyword": "Examples"
});
formatter.before({
  "duration": 144700,
  "status": "passed"
});
formatter.scenario({
  "line": 52,
  "name": "NASCO Eligibility Error response Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-error-response-validation;;2",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 41,
      "name": "@Error"
    },
    {
      "line": 41,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 43,
  "name": "Nasco Eligiblity request with \"050131115\" , \"521309706\" , \"ANJALI\" , \"TENDULKAR\" , \"1968-01-01\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 44,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 45,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 46,
  "name": "status result should be \"-1\"",
  "keyword": "And "
});
formatter.step({
  "line": 47,
  "name": "Errorcode is \"00002\"",
  "matchedColumns": [
    5
  ],
  "keyword": "And "
});
formatter.step({
  "line": 48,
  "name": "Errormessage is \"00001 - Message processing failed. No rows returned from the database for SubscriberNumber: 050131115\"",
  "matchedColumns": [
    6
  ],
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "050131115",
      "offset": 31
    },
    {
      "val": "521309706",
      "offset": 45
    },
    {
      "val": "ANJALI",
      "offset": 59
    },
    {
      "val": "TENDULKAR",
      "offset": 70
    },
    {
      "val": "1968-01-01",
      "offset": 84
    }
  ],
  "location": "NascoEligiblityStepDefinition.nasco_Eligiblity_request_with(String,String,String,String,String)"
});
formatter.result({
  "duration": 12175900,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "duration": 106460400,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "duration": 104400,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "-1",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "duration": 13418700,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "00002",
      "offset": 14
    }
  ],
  "location": "NascoEligiblityStepDefinition.errorcode_is(String)"
});
formatter.result({
  "duration": 14489600,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "00001 - Message processing failed. No rows returned from the database for SubscriberNumber: 050131115",
      "offset": 17
    }
  ],
  "location": "NascoEligiblityStepDefinition.errormessage_is(String)"
});
formatter.result({
  "duration": 16829800,
  "status": "passed"
});
formatter.after({
  "duration": 80668000,
  "status": "passed"
});
formatter.before({
  "duration": 96600,
  "status": "passed"
});
formatter.scenario({
  "line": 53,
  "name": "NASCO Eligibility Error response Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-error-response-validation;;3",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 41,
      "name": "@Error"
    },
    {
      "line": 41,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 43,
  "name": "Nasco Eligiblity request with \"0501311150000\" , \"511302170\" , \"ANJALI\" , \"TENDULKAR\" , \"1968-01-01\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 44,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 45,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 46,
  "name": "status result should be \"-1\"",
  "keyword": "And "
});
formatter.step({
  "line": 47,
  "name": "Errorcode is \"10020\"",
  "matchedColumns": [
    5
  ],
  "keyword": "And "
});
formatter.step({
  "line": 48,
  "name": "Errormessage is \"Message processing failed. Subscriber number should be of length 9 bytes.\"",
  "matchedColumns": [
    6
  ],
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "0501311150000",
      "offset": 31
    },
    {
      "val": "511302170",
      "offset": 49
    },
    {
      "val": "ANJALI",
      "offset": 63
    },
    {
      "val": "TENDULKAR",
      "offset": 74
    },
    {
      "val": "1968-01-01",
      "offset": 88
    }
  ],
  "location": "NascoEligiblityStepDefinition.nasco_Eligiblity_request_with(String,String,String,String,String)"
});
formatter.result({
  "duration": 13138500,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "duration": 105089900,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "duration": 76300,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "-1",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "duration": 18522300,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "10020",
      "offset": 14
    }
  ],
  "location": "NascoEligiblityStepDefinition.errorcode_is(String)"
});
formatter.result({
  "duration": 19830100,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "Message processing failed. Subscriber number should be of length 9 bytes.",
      "offset": 17
    }
  ],
  "location": "NascoEligiblityStepDefinition.errormessage_is(String)"
});
formatter.result({
  "duration": 14033300,
  "status": "passed"
});
formatter.after({
  "duration": 101738400,
  "status": "passed"
});
formatter.before({
  "duration": 130800,
  "status": "passed"
});
formatter.scenario({
  "line": 54,
  "name": "NASCO Eligibility Error response Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-error-response-validation;;4",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 41,
      "name": "@Error"
    },
    {
      "line": 41,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 43,
  "name": "Nasco Eligiblity request with \"\" , \"511302170\" , \"ANJALI\" , \"TENDULKAR\" , \"1968-01-01\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 44,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 45,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 46,
  "name": "status result should be \"-1\"",
  "keyword": "And "
});
formatter.step({
  "line": 47,
  "name": "Errorcode is \"10020\"",
  "matchedColumns": [
    5
  ],
  "keyword": "And "
});
formatter.step({
  "line": 48,
  "name": "Errormessage is \"Input parameter is invalid/empty\"",
  "matchedColumns": [
    6
  ],
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "",
      "offset": 31
    },
    {
      "val": "511302170",
      "offset": 36
    },
    {
      "val": "ANJALI",
      "offset": 50
    },
    {
      "val": "TENDULKAR",
      "offset": 61
    },
    {
      "val": "1968-01-01",
      "offset": 75
    }
  ],
  "location": "NascoEligiblityStepDefinition.nasco_Eligiblity_request_with(String,String,String,String,String)"
});
formatter.result({
  "duration": 14979600,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "duration": 113675400,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "duration": 91200,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "-1",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "duration": 15198300,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "10020",
      "offset": 14
    }
  ],
  "location": "NascoEligiblityStepDefinition.errorcode_is(String)"
});
formatter.result({
  "duration": 16560900,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "Input parameter is invalid/empty",
      "offset": 17
    }
  ],
  "location": "NascoEligiblityStepDefinition.errormessage_is(String)"
});
formatter.result({
  "duration": 22960600,
  "status": "passed"
});
formatter.after({
  "duration": 274284500,
  "status": "passed"
});
formatter.before({
  "duration": 254800,
  "status": "passed"
});
formatter.scenario({
  "line": 55,
  "name": "NASCO Eligibility Error response Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-error-response-validation;;5",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 41,
      "name": "@Error"
    },
    {
      "line": 41,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 43,
  "name": "Nasco Eligiblity request with \"050131115\" , \"511302170\" , \"\" , \"TENDULKAR\" , \"1968-01-01\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 44,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 45,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 46,
  "name": "status result should be \"-1\"",
  "keyword": "And "
});
formatter.step({
  "line": 47,
  "name": "Errorcode is \"10020\"",
  "matchedColumns": [
    5
  ],
  "keyword": "And "
});
formatter.step({
  "line": 48,
  "name": "Errormessage is \"Input parameter is invalid/empty\"",
  "matchedColumns": [
    6
  ],
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "050131115",
      "offset": 31
    },
    {
      "val": "511302170",
      "offset": 45
    },
    {
      "val": "",
      "offset": 59
    },
    {
      "val": "TENDULKAR",
      "offset": 64
    },
    {
      "val": "1968-01-01",
      "offset": 78
    }
  ],
  "location": "NascoEligiblityStepDefinition.nasco_Eligiblity_request_with(String,String,String,String,String)"
});
formatter.result({
  "duration": 13969800,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "duration": 122857600,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "duration": 68600,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "-1",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "duration": 16828300,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "10020",
      "offset": 14
    }
  ],
  "location": "NascoEligiblityStepDefinition.errorcode_is(String)"
});
formatter.result({
  "duration": 13843900,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "Input parameter is invalid/empty",
      "offset": 17
    }
  ],
  "location": "NascoEligiblityStepDefinition.errormessage_is(String)"
});
formatter.result({
  "duration": 13883600,
  "status": "passed"
});
formatter.after({
  "duration": 128876200,
  "status": "passed"
});
formatter.before({
  "duration": 431900,
  "status": "passed"
});
formatter.scenario({
  "line": 56,
  "name": "NASCO Eligibility Error response Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-error-response-validation;;6",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 41,
      "name": "@Error"
    },
    {
      "line": 41,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 43,
  "name": "Nasco Eligiblity request with \"050131115\" , \"511302170\" , \"ANJALI\" , \"\" , \"1968-01-01\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 44,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 45,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 46,
  "name": "status result should be \"-1\"",
  "keyword": "And "
});
formatter.step({
  "line": 47,
  "name": "Errorcode is \"10020\"",
  "matchedColumns": [
    5
  ],
  "keyword": "And "
});
formatter.step({
  "line": 48,
  "name": "Errormessage is \"Input parameter is invalid/empty\"",
  "matchedColumns": [
    6
  ],
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "050131115",
      "offset": 31
    },
    {
      "val": "511302170",
      "offset": 45
    },
    {
      "val": "ANJALI",
      "offset": 59
    },
    {
      "val": "",
      "offset": 70
    },
    {
      "val": "1968-01-01",
      "offset": 75
    }
  ],
  "location": "NascoEligiblityStepDefinition.nasco_Eligiblity_request_with(String,String,String,String,String)"
});
formatter.result({
  "duration": 11837800,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "duration": 114461900,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "duration": 79200,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "-1",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "duration": 21946400,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "10020",
      "offset": 14
    }
  ],
  "location": "NascoEligiblityStepDefinition.errorcode_is(String)"
});
formatter.result({
  "duration": 13412700,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "Input parameter is invalid/empty",
      "offset": 17
    }
  ],
  "location": "NascoEligiblityStepDefinition.errormessage_is(String)"
});
formatter.result({
  "duration": 13823500,
  "status": "passed"
});
formatter.after({
  "duration": 83447800,
  "status": "passed"
});
formatter.before({
  "duration": 1049500,
  "status": "passed"
});
formatter.scenario({
  "line": 57,
  "name": "NASCO Eligibility Error response Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-error-response-validation;;7",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 41,
      "name": "@Error"
    },
    {
      "line": 41,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 43,
  "name": "Nasco Eligiblity request with \"050131115\" , \"511302170\" , \"ANJALI\" , \"TENDULKAR\" , \"\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 44,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 45,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 46,
  "name": "status result should be \"-1\"",
  "keyword": "And "
});
formatter.step({
  "line": 47,
  "name": "Errorcode is \"10020\"",
  "matchedColumns": [
    5
  ],
  "keyword": "And "
});
formatter.step({
  "line": 48,
  "name": "Errormessage is \"Input parameter is invalid/empty\"",
  "matchedColumns": [
    6
  ],
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "050131115",
      "offset": 31
    },
    {
      "val": "511302170",
      "offset": 45
    },
    {
      "val": "ANJALI",
      "offset": 59
    },
    {
      "val": "TENDULKAR",
      "offset": 70
    },
    {
      "val": "",
      "offset": 84
    }
  ],
  "location": "NascoEligiblityStepDefinition.nasco_Eligiblity_request_with(String,String,String,String,String)"
});
formatter.result({
  "duration": 21024200,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "duration": 126006500,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "duration": 443800,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "-1",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "duration": 13509600,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "10020",
      "offset": 14
    }
  ],
  "location": "NascoEligiblityStepDefinition.errorcode_is(String)"
});
formatter.result({
  "duration": 14342600,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "Input parameter is invalid/empty",
      "offset": 17
    }
  ],
  "location": "NascoEligiblityStepDefinition.errormessage_is(String)"
});
formatter.result({
  "duration": 13799400,
  "status": "passed"
});
formatter.after({
  "duration": 122224300,
  "status": "passed"
});
formatter.before({
  "duration": 181100,
  "status": "passed"
});
formatter.scenario({
  "line": 58,
  "name": "NASCO Eligibility Error response Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-error-response-validation;;8",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 41,
      "name": "@Error"
    },
    {
      "line": 41,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 43,
  "name": "Nasco Eligiblity request with \"050131115\" , \"511302170\" , \"PRIYA\" , \"SHARMA\" , \"1968-01-01\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 44,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 45,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 46,
  "name": "status result should be \"-1\"",
  "keyword": "And "
});
formatter.step({
  "line": 47,
  "name": "Errorcode is \"00002\"",
  "matchedColumns": [
    5
  ],
  "keyword": "And "
});
formatter.step({
  "line": 48,
  "name": "Errormessage is \"00001 - Message processing failed. No rows returned from the database for SubscriberNumber: 050131115\"",
  "matchedColumns": [
    6
  ],
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "050131115",
      "offset": 31
    },
    {
      "val": "511302170",
      "offset": 45
    },
    {
      "val": "PRIYA",
      "offset": 59
    },
    {
      "val": "SHARMA",
      "offset": 69
    },
    {
      "val": "1968-01-01",
      "offset": 80
    }
  ],
  "location": "NascoEligiblityStepDefinition.nasco_Eligiblity_request_with(String,String,String,String,String)"
});
formatter.result({
  "duration": 12177400,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "duration": 110484900,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "duration": 79200,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "-1",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "duration": 12804100,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "00002",
      "offset": 14
    }
  ],
  "location": "NascoEligiblityStepDefinition.errorcode_is(String)"
});
formatter.result({
  "duration": 14737700,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "00001 - Message processing failed. No rows returned from the database for SubscriberNumber: 050131115",
      "offset": 17
    }
  ],
  "location": "NascoEligiblityStepDefinition.errormessage_is(String)"
});
formatter.result({
  "duration": 13471700,
  "status": "passed"
});
formatter.after({
  "duration": 76285100,
  "status": "passed"
});
formatter.before({
  "duration": 166900,
  "status": "passed"
});
formatter.scenario({
  "line": 59,
  "name": "NASCO Eligibility Error response Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-error-response-validation;;9",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 41,
      "name": "@Error"
    },
    {
      "line": 41,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 43,
  "name": "Nasco Eligiblity request with \"050852139\" , \"002311111\" , \"GENEV@\" , \"JONES\" , \"1969-12-12\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 44,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 45,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 46,
  "name": "status result should be \"-1\"",
  "keyword": "And "
});
formatter.step({
  "line": 47,
  "name": "Errorcode is \"00002\"",
  "matchedColumns": [
    5
  ],
  "keyword": "And "
});
formatter.step({
  "line": 48,
  "name": "Errormessage is \"00001 - Message processing failed. No rows returned from the database for SubscriberNumber: 050852139\"",
  "matchedColumns": [
    6
  ],
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "050852139",
      "offset": 31
    },
    {
      "val": "002311111",
      "offset": 45
    },
    {
      "val": "GENEV@",
      "offset": 59
    },
    {
      "val": "JONES",
      "offset": 70
    },
    {
      "val": "1969-12-12",
      "offset": 80
    }
  ],
  "location": "NascoEligiblityStepDefinition.nasco_Eligiblity_request_with(String,String,String,String,String)"
});
formatter.result({
  "duration": 10180500,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "duration": 115877400,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "duration": 88900,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "-1",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "duration": 20177000,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "00002",
      "offset": 14
    }
  ],
  "location": "NascoEligiblityStepDefinition.errorcode_is(String)"
});
formatter.result({
  "duration": 16239100,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "00001 - Message processing failed. No rows returned from the database for SubscriberNumber: 050852139",
      "offset": 17
    }
  ],
  "location": "NascoEligiblityStepDefinition.errormessage_is(String)"
});
formatter.result({
  "duration": 15586100,
  "status": "passed"
});
formatter.after({
  "duration": 97732400,
  "status": "passed"
});
formatter.before({
  "duration": 141700,
  "status": "passed"
});
formatter.scenario({
  "line": 60,
  "name": "NASCO Eligibility Error response Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-error-response-validation;;10",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 41,
      "name": "@Error"
    },
    {
      "line": 41,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 43,
  "name": "Nasco Eligiblity request with \"700936812\" , \"002311111\" , \"GENEVA\" , \"JONE$$\" , \"1969-12-12\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 44,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 45,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 46,
  "name": "status result should be \"-1\"",
  "keyword": "And "
});
formatter.step({
  "line": 47,
  "name": "Errorcode is \"00002\"",
  "matchedColumns": [
    5
  ],
  "keyword": "And "
});
formatter.step({
  "line": 48,
  "name": "Errormessage is \"00001 - Message processing failed. No rows returned from the database for SubscriberNumber: 700936812\"",
  "matchedColumns": [
    6
  ],
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "700936812",
      "offset": 31
    },
    {
      "val": "002311111",
      "offset": 45
    },
    {
      "val": "GENEVA",
      "offset": 59
    },
    {
      "val": "JONE$$",
      "offset": 70
    },
    {
      "val": "1969-12-12",
      "offset": 81
    }
  ],
  "location": "NascoEligiblityStepDefinition.nasco_Eligiblity_request_with(String,String,String,String,String)"
});
formatter.result({
  "duration": 13046800,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "duration": 107125700,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "duration": 67800,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "-1",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "duration": 14947100,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "00002",
      "offset": 14
    }
  ],
  "location": "NascoEligiblityStepDefinition.errorcode_is(String)"
});
formatter.result({
  "duration": 15743700,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "00001 - Message processing failed. No rows returned from the database for SubscriberNumber: 700936812",
      "offset": 17
    }
  ],
  "location": "NascoEligiblityStepDefinition.errormessage_is(String)"
});
formatter.result({
  "duration": 17481700,
  "status": "passed"
});
formatter.after({
  "duration": 83194600,
  "status": "passed"
});
formatter.before({
  "duration": 114000,
  "status": "passed"
});
formatter.scenario({
  "line": 61,
  "name": "NASCO Eligibility Error response Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-error-response-validation;;11",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 41,
      "name": "@Error"
    },
    {
      "line": 41,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 43,
  "name": "Nasco Eligiblity request with \"700936812\" , \"002311111\" , \"GENEVA\" , \"JONES\" , \"1969-15-12\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 44,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 45,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 46,
  "name": "status result should be \"-1\"",
  "keyword": "And "
});
formatter.step({
  "line": 47,
  "name": "Errorcode is \"10020\"",
  "matchedColumns": [
    5
  ],
  "keyword": "And "
});
formatter.step({
  "line": 48,
  "name": "Errormessage is \"Input parameter dateOfBirth is in invalid format\"",
  "matchedColumns": [
    6
  ],
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "700936812",
      "offset": 31
    },
    {
      "val": "002311111",
      "offset": 45
    },
    {
      "val": "GENEVA",
      "offset": 59
    },
    {
      "val": "JONES",
      "offset": 70
    },
    {
      "val": "1969-15-12",
      "offset": 80
    }
  ],
  "location": "NascoEligiblityStepDefinition.nasco_Eligiblity_request_with(String,String,String,String,String)"
});
formatter.result({
  "duration": 10415100,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "duration": 102153400,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "duration": 59900,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "-1",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "duration": 15507200,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "10020",
      "offset": 14
    }
  ],
  "location": "NascoEligiblityStepDefinition.errorcode_is(String)"
});
formatter.result({
  "duration": 13515600,
  "status": "passed"
});
formatter.match({
  "arguments": [
    {
      "val": "Input parameter dateOfBirth is in invalid format",
      "offset": 17
    }
  ],
  "location": "NascoEligiblityStepDefinition.errormessage_is(String)"
});
formatter.result({
  "duration": 12308200,
  "status": "passed"
});
formatter.after({
  "duration": 101260400,
  "status": "passed"
});
formatter.scenarioOutline({
  "comments": [
    {
      "line": 64,
      "value": "#Validation of Audit Headers and Payload Logging for success and error scenarios"
    }
  ],
  "line": 66,
  "name": "NASCO Eligibility Header and Payload Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-header-and-payload-validation",
  "type": "scenario_outline",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 65,
      "name": "@Regression"
    },
    {
      "line": 65,
      "name": "@Header"
    }
  ]
});
formatter.step({
  "line": 67,
  "name": "Nasco Eligiblity request with \"\u003cParameter#1\u003e\" , \"\u003cParameter#2\u003e\" , \"\u003cParameter#3\u003e\" , \"\u003cParameter#4\u003e\" , \"\u003cParameter#5\u003e\"  and headers \"\u003cX-ClientName\u003e\",\"\u003cX-UserId\u003e\",\"\u003cX-TrackingId\u003e\",\"\u003cX-ClientSessionId\u003e\",\"\u003cX-SubmitDateTime\u003e\",\"\u003cX-UserRole\u003e\",\"\u003cX-Mgwapp-Id\u003e\"",
  "keyword": "Given "
});
formatter.step({
  "line": 68,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 69,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 70,
  "name": "API headers validation against DB",
  "keyword": "And "
});
formatter.step({
  "line": 71,
  "name": "API payload validation against DB",
  "keyword": "And "
});
formatter.examples({
  "line": 74,
  "name": "",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-header-and-payload-validation;",
  "rows": [
    {
      "cells": [
        "Parameter#1",
        "Parameter#2",
        "Parameter#3",
        "Parameter#4",
        "Parameter#5",
        "X-ClientName",
        "X-UserId",
        "X-TrackingId",
        "X-ClientSessionId",
        "X-SubmitDateTime",
        "X-UserRole",
        "X-Mgwapp-Id"
      ],
      "line": 75,
      "id": "nasco-eligiblity-validation;nasco-eligibility-header-and-payload-validation;;1"
    },
    {
      "cells": [
        "050852139",
        "521313422",
        "JOHN",
        "OOPONE",
        "1956-01-01",
        "ClientName1",
        "UserId1",
        "TrackingId010",
        "ClientSessionId1",
        "SubmitDateTime1",
        "UserRole1",
        "Mgwapp-Id1"
      ],
      "line": 76,
      "id": "nasco-eligiblity-validation;nasco-eligibility-header-and-payload-validation;;2"
    },
    {
      "cells": [
        "050852139",
        "521313421",
        "JOHN",
        "OOPONE",
        "1956-01-01",
        "ClientName2",
        "UserId2",
        "TrackingId009",
        "ClientSessionId2",
        "SubmitDateTime2",
        "UserRole2",
        "Mgwapp-Id2"
      ],
      "line": 77,
      "id": "nasco-eligiblity-validation;nasco-eligibility-header-and-payload-validation;;3"
    }
  ],
  "keyword": "Examples"
});
formatter.before({
  "duration": 143300,
  "status": "passed"
});
formatter.scenario({
  "line": 76,
  "name": "NASCO Eligibility Header and Payload Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-header-and-payload-validation;;2",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 65,
      "name": "@Header"
    },
    {
      "line": 65,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 67,
  "name": "Nasco Eligiblity request with \"050852139\" , \"521313422\" , \"JOHN\" , \"OOPONE\" , \"1956-01-01\"  and headers \"ClientName1\",\"UserId1\",\"TrackingId010\",\"ClientSessionId1\",\"SubmitDateTime1\",\"UserRole1\",\"Mgwapp-Id1\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 68,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 69,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 70,
  "name": "API headers validation against DB",
  "keyword": "And "
});
formatter.step({
  "line": 71,
  "name": "API payload validation against DB",
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "050852139",
      "offset": 31
    },
    {
      "val": "521313422",
      "offset": 45
    },
    {
      "val": "JOHN",
      "offset": 59
    },
    {
      "val": "OOPONE",
      "offset": 68
    },
    {
      "val": "1956-01-01",
      "offset": 79
    },
    {
      "val": "ClientName1",
      "offset": 105
    },
    {
      "val": "UserId1",
      "offset": 119
    },
    {
      "val": "TrackingId010",
      "offset": 129
    },
    {
      "val": "ClientSessionId1",
      "offset": 145
    },
    {
      "val": "SubmitDateTime1",
      "offset": 164
    },
    {
      "val": "UserRole1",
      "offset": 182
    },
    {
      "val": "Mgwapp-Id1",
      "offset": 194
    }
  ],
  "location": "NascoEligiblityStepDefinition.nasco_Eligiblity_request_with_and_headers(String,String,String,String,String,String,String,String,String,String,String,String)"
});
formatter.result({
  "duration": 25663800,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "duration": 108487100,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "duration": 60800,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.api_headers_validation_against_DB()"
});
formatter.result({
  "duration": 160546100,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.api_payload_validation_against_DB()"
});
formatter.result({
  "duration": 140092500,
  "status": "passed"
});
formatter.after({
  "duration": 88019400,
  "status": "passed"
});
formatter.before({
  "duration": 110300,
  "status": "passed"
});
formatter.scenario({
  "line": 77,
  "name": "NASCO Eligibility Header and Payload Validation",
  "description": "",
  "id": "nasco-eligiblity-validation;nasco-eligibility-header-and-payload-validation;;3",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 65,
      "name": "@Header"
    },
    {
      "line": 65,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 67,
  "name": "Nasco Eligiblity request with \"050852139\" , \"521313421\" , \"JOHN\" , \"OOPONE\" , \"1956-01-01\"  and headers \"ClientName2\",\"UserId2\",\"TrackingId009\",\"ClientSessionId2\",\"SubmitDateTime2\",\"UserRole2\",\"Mgwapp-Id2\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 68,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 69,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 70,
  "name": "API headers validation against DB",
  "keyword": "And "
});
formatter.step({
  "line": 71,
  "name": "API payload validation against DB",
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "050852139",
      "offset": 31
    },
    {
      "val": "521313421",
      "offset": 45
    },
    {
      "val": "JOHN",
      "offset": 59
    },
    {
      "val": "OOPONE",
      "offset": 68
    },
    {
      "val": "1956-01-01",
      "offset": 79
    },
    {
      "val": "ClientName2",
      "offset": 105
    },
    {
      "val": "UserId2",
      "offset": 119
    },
    {
      "val": "TrackingId009",
      "offset": 129
    },
    {
      "val": "ClientSessionId2",
      "offset": 145
    },
    {
      "val": "SubmitDateTime2",
      "offset": 164
    },
    {
      "val": "UserRole2",
      "offset": 182
    },
    {
      "val": "Mgwapp-Id2",
      "offset": 194
    }
  ],
  "location": "NascoEligiblityStepDefinition.nasco_Eligiblity_request_with_and_headers(String,String,String,String,String,String,String,String,String,String,String,String)"
});
formatter.result({
  "duration": 14401300,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "duration": 105796400,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "duration": 56200,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.api_headers_validation_against_DB()"
});
formatter.result({
  "duration": 101656900,
  "status": "passed"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.api_payload_validation_against_DB()"
});
formatter.result({
  "duration": 129130100,
  "status": "passed"
});
formatter.after({
  "duration": 87662300,
  "status": "passed"
});
formatter.uri("Sample.feature");
formatter.feature({
  "line": 1,
  "name": "{API Name} Validation",
  "description": "",
  "id": "{api-name}-validation",
  "keyword": "Feature"
});
formatter.scenarioOutline({
  "comments": [
    {
      "line": 2,
      "value": "#API Description: {Description about API functionality}"
    },
    {
      "line": 4,
      "value": "#Basic Success Scenarios with combinations of request parameters"
    }
  ],
  "line": 6,
  "name": "Basic Success response Validation",
  "description": "",
  "id": "{api-name}-validation;basic-success-response-validation",
  "type": "scenario_outline",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 5,
      "name": "@Smoke"
    },
    {
      "line": 5,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 7,
  "name": "{API Name} request with \"\u003cParameter#1\u003e\",\"\u003cParameter#2\u003e\",\"\u003cParameter#3\u003e\",\"\u003cParameter#4\u003e\",\"\u003cParameter#5\u003e\"",
  "keyword": "Given "
});
formatter.step({
  "line": 8,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 9,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 10,
  "name": "status result should be \"0\"",
  "keyword": "And "
});
formatter.step({
  "line": 11,
  "name": "response contains {API Specific Data}",
  "keyword": "And "
});
formatter.examples({
  "line": 13,
  "name": "",
  "description": "",
  "id": "{api-name}-validation;basic-success-response-validation;",
  "rows": [
    {
      "cells": [
        "Parameter#1",
        "Parameter#2",
        "Parameter#3",
        "Parameter#4",
        "Parameter#5"
      ],
      "line": 14,
      "id": "{api-name}-validation;basic-success-response-validation;;1"
    },
    {
      "cells": [
        "700936812",
        "002311111",
        "GENEVA",
        "JONES",
        "1969-12-12"
      ],
      "line": 15,
      "id": "{api-name}-validation;basic-success-response-validation;;2"
    },
    {
      "cells": [
        "050852139",
        "521313422",
        "JOHN",
        "OOPONE",
        ""
      ],
      "line": 16,
      "id": "{api-name}-validation;basic-success-response-validation;;3"
    },
    {
      "cells": [
        "050852139",
        "",
        "JOHN",
        "OOPONE",
        "1956-01-01"
      ],
      "line": 17,
      "id": "{api-name}-validation;basic-success-response-validation;;4"
    }
  ],
  "keyword": "Examples"
});
formatter.before({
  "duration": 109400,
  "status": "passed"
});
formatter.scenario({
  "line": 15,
  "name": "Basic Success response Validation",
  "description": "",
  "id": "{api-name}-validation;basic-success-response-validation;;2",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 5,
      "name": "@Smoke"
    },
    {
      "line": 5,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 7,
  "name": "{API Name} request with \"700936812\",\"002311111\",\"GENEVA\",\"JONES\",\"1969-12-12\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 8,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 9,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 10,
  "name": "status result should be \"0\"",
  "keyword": "And "
});
formatter.step({
  "line": 11,
  "name": "response contains {API Specific Data}",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "status": "skipped"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "status": "skipped"
});
formatter.match({
  "arguments": [
    {
      "val": "0",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "status": "skipped"
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.after({
  "duration": 95630600,
  "status": "passed"
});
formatter.before({
  "duration": 86500,
  "status": "passed"
});
formatter.scenario({
  "line": 16,
  "name": "Basic Success response Validation",
  "description": "",
  "id": "{api-name}-validation;basic-success-response-validation;;3",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 5,
      "name": "@Smoke"
    },
    {
      "line": 5,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 7,
  "name": "{API Name} request with \"050852139\",\"521313422\",\"JOHN\",\"OOPONE\",\"\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 8,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 9,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 10,
  "name": "status result should be \"0\"",
  "keyword": "And "
});
formatter.step({
  "line": 11,
  "name": "response contains {API Specific Data}",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "status": "skipped"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "status": "skipped"
});
formatter.match({
  "arguments": [
    {
      "val": "0",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "status": "skipped"
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.after({
  "duration": 100653200,
  "status": "passed"
});
formatter.before({
  "duration": 120100,
  "status": "passed"
});
formatter.scenario({
  "line": 17,
  "name": "Basic Success response Validation",
  "description": "",
  "id": "{api-name}-validation;basic-success-response-validation;;4",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 5,
      "name": "@Smoke"
    },
    {
      "line": 5,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 7,
  "name": "{API Name} request with \"050852139\",\"\",\"JOHN\",\"OOPONE\",\"1956-01-01\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 8,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 9,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 10,
  "name": "status result should be \"0\"",
  "keyword": "And "
});
formatter.step({
  "line": 11,
  "name": "response contains {API Specific Data}",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "status": "skipped"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "status": "skipped"
});
formatter.match({
  "arguments": [
    {
      "val": "0",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "status": "skipped"
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.after({
  "duration": 93983500,
  "status": "passed"
});
formatter.scenarioOutline({
  "comments": [
    {
      "line": 21,
      "value": "#Comprehensive Success Scenarios with validation against source"
    }
  ],
  "line": 23,
  "name": "Detailed Success response Validation",
  "description": "",
  "id": "{api-name}-validation;detailed-success-response-validation",
  "type": "scenario_outline",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 22,
      "name": "@Functional"
    },
    {
      "line": 22,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 24,
  "name": "{API Name} request with \"\u003cParameter#1\u003e\",\"\u003cParameter#2\u003e\",\"\u003cParameter#3\u003e\",\"\u003cParameter#4\u003e\",\"\u003cParameter#5\u003e\"",
  "keyword": "Given "
});
formatter.step({
  "line": 25,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 26,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 27,
  "name": "status result should be \"0\"",
  "keyword": "And "
});
formatter.step({
  "line": 28,
  "name": "API response fields validation against {source}",
  "keyword": "And "
});
formatter.examples({
  "line": 30,
  "name": "",
  "description": "",
  "id": "{api-name}-validation;detailed-success-response-validation;",
  "rows": [
    {
      "cells": [
        "Parameter#1",
        "Parameter#2",
        "Parameter#3",
        "Parameter#4",
        "Parameter#5"
      ],
      "line": 31,
      "id": "{api-name}-validation;detailed-success-response-validation;;1"
    },
    {
      "cells": [
        "700936812",
        "002311111",
        "GENEVA",
        "JONES",
        "1969-12-12"
      ],
      "line": 32,
      "id": "{api-name}-validation;detailed-success-response-validation;;2"
    },
    {
      "cells": [
        "050852139",
        "521313422",
        "JOHN",
        "OOPONE",
        "1956-01-01"
      ],
      "line": 33,
      "id": "{api-name}-validation;detailed-success-response-validation;;3"
    }
  ],
  "keyword": "Examples"
});
formatter.before({
  "duration": 85800,
  "status": "passed"
});
formatter.scenario({
  "line": 32,
  "name": "Detailed Success response Validation",
  "description": "",
  "id": "{api-name}-validation;detailed-success-response-validation;;2",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 22,
      "name": "@Functional"
    },
    {
      "line": 22,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 24,
  "name": "{API Name} request with \"700936812\",\"002311111\",\"GENEVA\",\"JONES\",\"1969-12-12\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 25,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 26,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 27,
  "name": "status result should be \"0\"",
  "keyword": "And "
});
formatter.step({
  "line": 28,
  "name": "API response fields validation against {source}",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "status": "skipped"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "status": "skipped"
});
formatter.match({
  "arguments": [
    {
      "val": "0",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "status": "skipped"
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.after({
  "duration": 91693200,
  "status": "passed"
});
formatter.before({
  "duration": 86100,
  "status": "passed"
});
formatter.scenario({
  "line": 33,
  "name": "Detailed Success response Validation",
  "description": "",
  "id": "{api-name}-validation;detailed-success-response-validation;;3",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 22,
      "name": "@Functional"
    },
    {
      "line": 22,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 24,
  "name": "{API Name} request with \"050852139\",\"521313422\",\"JOHN\",\"OOPONE\",\"1956-01-01\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 25,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 26,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 27,
  "name": "status result should be \"0\"",
  "keyword": "And "
});
formatter.step({
  "line": 28,
  "name": "API response fields validation against {source}",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "status": "skipped"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "status": "skipped"
});
formatter.match({
  "arguments": [
    {
      "val": "0",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "status": "skipped"
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.after({
  "duration": 91550800,
  "status": "passed"
});
formatter.scenarioOutline({
  "comments": [
    {
      "line": 37,
      "value": "#Validation for Error Scenarios with Null and Invalid parameters"
    }
  ],
  "line": 39,
  "name": "Error response Validation",
  "description": "",
  "id": "{api-name}-validation;error-response-validation",
  "type": "scenario_outline",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 38,
      "name": "@Error"
    },
    {
      "line": 38,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 40,
  "name": "{API Name} request with \"\u003cParameter#1\u003e\",\"\u003cParameter#2\u003e\",\"\u003cParameter#3\u003e\",\"\u003cParameter#4\u003e\",\"\u003cParameter#5\u003e\"",
  "keyword": "Given "
});
formatter.step({
  "line": 41,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 42,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 43,
  "name": "status result should be \"-1\"",
  "keyword": "And "
});
formatter.step({
  "line": 44,
  "name": "Errorcode is \"\u003cerrorcode\u003e\"",
  "keyword": "And "
});
formatter.step({
  "line": 45,
  "name": "Errormessage is \"\u003cerrormessage\u003e\"",
  "keyword": "And "
});
formatter.examples({
  "line": 47,
  "name": "",
  "description": "",
  "id": "{api-name}-validation;error-response-validation;",
  "rows": [
    {
      "cells": [
        "Parameter#1",
        "Parameter#2",
        "Parameter#3",
        "Parameter#4",
        "Parameter#5",
        "errorcode",
        "errormessage"
      ],
      "line": 48,
      "id": "{api-name}-validation;error-response-validation;;1"
    },
    {
      "cells": [
        "",
        "002311111",
        "GENEVA",
        "JONES",
        "1969-12-12",
        "10020",
        "Input parameter is invalid/empty"
      ],
      "line": 49,
      "id": "{api-name}-validation;error-response-validation;;2"
    },
    {
      "cells": [
        "050852139",
        "521313422",
        "JOHN",
        "OOPONE",
        "19-01-01",
        "10020",
        "Input parameter dateOfBirth is in invalid format"
      ],
      "line": 50,
      "id": "{api-name}-validation;error-response-validation;;3"
    }
  ],
  "keyword": "Examples"
});
formatter.before({
  "duration": 156800,
  "status": "passed"
});
formatter.scenario({
  "line": 49,
  "name": "Error response Validation",
  "description": "",
  "id": "{api-name}-validation;error-response-validation;;2",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 38,
      "name": "@Error"
    },
    {
      "line": 38,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 40,
  "name": "{API Name} request with \"\",\"002311111\",\"GENEVA\",\"JONES\",\"1969-12-12\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 41,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 42,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 43,
  "name": "status result should be \"-1\"",
  "keyword": "And "
});
formatter.step({
  "line": 44,
  "name": "Errorcode is \"10020\"",
  "matchedColumns": [
    5
  ],
  "keyword": "And "
});
formatter.step({
  "line": 45,
  "name": "Errormessage is \"Input parameter is invalid/empty\"",
  "matchedColumns": [
    6
  ],
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "status": "skipped"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "status": "skipped"
});
formatter.match({
  "arguments": [
    {
      "val": "-1",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "status": "skipped"
});
formatter.match({
  "arguments": [
    {
      "val": "10020",
      "offset": 14
    }
  ],
  "location": "NascoEligiblityStepDefinition.errorcode_is(String)"
});
formatter.result({
  "status": "skipped"
});
formatter.match({
  "arguments": [
    {
      "val": "Input parameter is invalid/empty",
      "offset": 17
    }
  ],
  "location": "NascoEligiblityStepDefinition.errormessage_is(String)"
});
formatter.result({
  "status": "skipped"
});
formatter.after({
  "duration": 338789900,
  "status": "passed"
});
formatter.before({
  "duration": 1306300,
  "status": "passed"
});
formatter.scenario({
  "line": 50,
  "name": "Error response Validation",
  "description": "",
  "id": "{api-name}-validation;error-response-validation;;3",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 38,
      "name": "@Error"
    },
    {
      "line": 38,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 40,
  "name": "{API Name} request with \"050852139\",\"521313422\",\"JOHN\",\"OOPONE\",\"19-01-01\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 41,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 42,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 43,
  "name": "status result should be \"-1\"",
  "keyword": "And "
});
formatter.step({
  "line": 44,
  "name": "Errorcode is \"10020\"",
  "matchedColumns": [
    5
  ],
  "keyword": "And "
});
formatter.step({
  "line": 45,
  "name": "Errormessage is \"Input parameter dateOfBirth is in invalid format\"",
  "matchedColumns": [
    6
  ],
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "status": "skipped"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "status": "skipped"
});
formatter.match({
  "arguments": [
    {
      "val": "-1",
      "offset": 25
    }
  ],
  "location": "NascoEligiblityStepDefinition.status_result_should_be(String)"
});
formatter.result({
  "status": "skipped"
});
formatter.match({
  "arguments": [
    {
      "val": "10020",
      "offset": 14
    }
  ],
  "location": "NascoEligiblityStepDefinition.errorcode_is(String)"
});
formatter.result({
  "status": "skipped"
});
formatter.match({
  "arguments": [
    {
      "val": "Input parameter dateOfBirth is in invalid format",
      "offset": 17
    }
  ],
  "location": "NascoEligiblityStepDefinition.errormessage_is(String)"
});
formatter.result({
  "status": "skipped"
});
formatter.after({
  "duration": 189284900,
  "status": "passed"
});
formatter.scenarioOutline({
  "comments": [
    {
      "line": 55,
      "value": "#Validation of Audit Headers and Payload Logging for success and error scenarios"
    }
  ],
  "line": 57,
  "name": "Header and Payload Validation",
  "description": "",
  "id": "{api-name}-validation;header-and-payload-validation",
  "type": "scenario_outline",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 56,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 58,
  "name": "{API Name} request with \"\u003cParameter#1\u003e\",\"\u003cParameter#2\u003e\",\"\u003cParameter#3\u003e\",\"\u003cParameter#4\u003e\",\"\u003cParameter#5\u003e\" and headers \"\u003cX-ClientName\u003e\",\"\u003cX-UserId\u003e\",\"\u003cX-TrackingId\u003e\",\"\u003cX-ClientSessionId\u003e\",\"\u003cX-SubmitDateTime\u003e\",\"\u003cX-UserRole\u003e\",\"\u003cX-Mgwapp-Id\u003e\"",
  "keyword": "Given "
});
formatter.step({
  "line": 59,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 60,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 61,
  "name": "API headers validation against DB",
  "keyword": "And "
});
formatter.step({
  "line": 62,
  "name": "API payload validation against DB",
  "keyword": "And "
});
formatter.examples({
  "line": 65,
  "name": "",
  "description": "",
  "id": "{api-name}-validation;header-and-payload-validation;",
  "rows": [
    {
      "cells": [
        "Parameter#1",
        "Parameter#2",
        "Parameter#3",
        "Parameter#4",
        "Parameter#5",
        "X-ClientName",
        "X-UserId",
        "X-TrackingId",
        "X-ClientSessionId",
        "X-SubmitDateTime",
        "X-UserRole",
        "X-Mgwapp-Id"
      ],
      "line": 66,
      "id": "{api-name}-validation;header-and-payload-validation;;1"
    },
    {
      "cells": [
        "050852139",
        "521313422",
        "JOHN",
        "OOPONE",
        "1956-01-01",
        "ClientName1",
        "UserId1",
        "TrackingId1",
        "ClientSessionId1",
        "SubmitDateTime1",
        "UserRole1",
        "Mgwapp-Id1"
      ],
      "line": 67,
      "id": "{api-name}-validation;header-and-payload-validation;;2"
    }
  ],
  "keyword": "Examples"
});
formatter.before({
  "duration": 575700,
  "status": "passed"
});
formatter.scenario({
  "line": 67,
  "name": "Header and Payload Validation",
  "description": "",
  "id": "{api-name}-validation;header-and-payload-validation;;2",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 56,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 58,
  "name": "{API Name} request with \"050852139\",\"521313422\",\"JOHN\",\"OOPONE\",\"1956-01-01\" and headers \"ClientName1\",\"UserId1\",\"TrackingId1\",\"ClientSessionId1\",\"SubmitDateTime1\",\"UserRole1\",\"Mgwapp-Id1\"",
  "matchedColumns": [
    0,
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 59,
  "name": "user submits the API request",
  "keyword": "When "
});
formatter.step({
  "line": 60,
  "name": "response should be successful",
  "keyword": "Then "
});
formatter.step({
  "line": 61,
  "name": "API headers validation against DB",
  "keyword": "And "
});
formatter.step({
  "line": 62,
  "name": "API payload validation against DB",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.user_submits_the_API_request()"
});
formatter.result({
  "status": "skipped"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.response_should_be_successful()"
});
formatter.result({
  "status": "skipped"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.api_headers_validation_against_DB()"
});
formatter.result({
  "status": "skipped"
});
formatter.match({
  "location": "NascoEligiblityStepDefinition.api_payload_validation_against_DB()"
});
formatter.result({
  "status": "skipped"
});
formatter.after({
  "duration": 133172800,
  "status": "passed"
});
formatter.uri("memberRights.feature");
formatter.feature({
  "line": 1,
  "name": "Member Rights validation",
  "description": "",
  "id": "member-rights-validation",
  "keyword": "Feature"
});
formatter.scenarioOutline({
  "line": 4,
  "name": "Valid Member Rights response",
  "description": "",
  "id": "member-rights-validation;valid-member-rights-response",
  "type": "scenario_outline",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 3,
      "name": "@Smoke"
    },
    {
      "line": 3,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 5,
  "name": "Member Rights request with \"\u003csubscriberNumber\u003e\"",
  "keyword": "Given "
});
formatter.step({
  "line": 6,
  "name": "user submits the Member Rights request",
  "keyword": "When "
});
formatter.step({
  "line": 7,
  "name": "response is successful",
  "keyword": "Then "
});
formatter.step({
  "line": 8,
  "name": "memberRights are present in the response",
  "keyword": "And "
});
formatter.examples({
  "line": 11,
  "name": "",
  "description": "",
  "id": "member-rights-validation;valid-member-rights-response;",
  "rows": [
    {
      "cells": [
        "subscriberNumber"
      ],
      "line": 12,
      "id": "member-rights-validation;valid-member-rights-response;;1"
    },
    {
      "cells": [
        "0506726100000"
      ],
      "line": 13,
      "id": "member-rights-validation;valid-member-rights-response;;2"
    },
    {
      "cells": [
        "9699834650000"
      ],
      "line": 14,
      "id": "member-rights-validation;valid-member-rights-response;;3"
    }
  ],
  "keyword": "Examples"
});
formatter.before({
  "duration": 84500,
  "status": "passed"
});
formatter.scenario({
  "line": 13,
  "name": "Valid Member Rights response",
  "description": "",
  "id": "member-rights-validation;valid-member-rights-response;;2",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 3,
      "name": "@Smoke"
    },
    {
      "line": 3,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 5,
  "name": "Member Rights request with \"0506726100000\"",
  "matchedColumns": [
    0
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 6,
  "name": "user submits the Member Rights request",
  "keyword": "When "
});
formatter.step({
  "line": 7,
  "name": "response is successful",
  "keyword": "Then "
});
formatter.step({
  "line": 8,
  "name": "memberRights are present in the response",
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "0506726100000",
      "offset": 28
    }
  ],
  "location": "MemberRightsStepDefinitions.member_Rights_request_with(String)"
});
formatter.result({
  "duration": 611069300,
  "status": "passed"
});
formatter.match({
  "location": "MemberRightsStepDefinitions.user_submits_the_Member_Rights_request()"
});
formatter.result({
  "duration": 208039600,
  "status": "passed"
});
formatter.match({
  "location": "MemberRightsStepDefinitions.response_is_successful()"
});
formatter.result({
  "duration": 120100,
  "status": "passed"
});
formatter.match({
  "location": "MemberRightsStepDefinitions.memberrights_are_present_in_the_response()"
});
formatter.result({
  "duration": 20188100,
  "status": "passed"
});
formatter.after({
  "duration": 105941900,
  "status": "passed"
});
formatter.before({
  "duration": 2152800,
  "status": "passed"
});
formatter.scenario({
  "line": 14,
  "name": "Valid Member Rights response",
  "description": "",
  "id": "member-rights-validation;valid-member-rights-response;;3",
  "type": "scenario",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "line": 3,
      "name": "@Smoke"
    },
    {
      "line": 3,
      "name": "@Regression"
    }
  ]
});
formatter.step({
  "line": 5,
  "name": "Member Rights request with \"9699834650000\"",
  "matchedColumns": [
    0
  ],
  "keyword": "Given "
});
formatter.step({
  "line": 6,
  "name": "user submits the Member Rights request",
  "keyword": "When "
});
formatter.step({
  "line": 7,
  "name": "response is successful",
  "keyword": "Then "
});
formatter.step({
  "line": 8,
  "name": "memberRights are present in the response",
  "keyword": "And "
});
formatter.match({
  "arguments": [
    {
      "val": "9699834650000",
      "offset": 28
    }
  ],
  "location": "MemberRightsStepDefinitions.member_Rights_request_with(String)"
});
formatter.result({
  "duration": 262695200,
  "status": "passed"
});
formatter.match({
  "location": "MemberRightsStepDefinitions.user_submits_the_Member_Rights_request()"
});
formatter.result({
  "duration": 185040400,
  "status": "passed"
});
formatter.match({
  "location": "MemberRightsStepDefinitions.response_is_successful()"
});
formatter.result({
  "duration": 85000,
  "status": "passed"
});
formatter.match({
  "location": "MemberRightsStepDefinitions.memberrights_are_present_in_the_response()"
});
formatter.result({
  "duration": 12689900,
  "status": "passed"
});
formatter.after({
  "duration": 107492400,
  "status": "passed"
});
});