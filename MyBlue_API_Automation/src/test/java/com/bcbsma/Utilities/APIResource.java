package com.bcbsma.Utilities;

public enum APIResource {

	//MemberInformationAPI - Extended URLs
	MemberSubscriberIdAndMemberAPI("/findBySubscriberIdAndMemberId"),
	MemberNameAndBirthdateAPI("/findByBirthdateAndName"),
	
	//PractitionerInformationAPI - Extended URLs
	PractitionerByProviderNumber("/findByProviderNumber"),
	PractitionerByCity("/findByCity"),
	PractitionerByFamilyName("/findByFamilyName"),
	PractitionerByName("/findByName"),
	PractitionerByPostalCode("/findByPostalCode");
	
	
	private String resourcepath;
	
	APIResource(String resourcepath)
	{
		this.resourcepath=resourcepath;
	}
	
	public String getResource()
	{
		return resourcepath;
	}
}
