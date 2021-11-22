package com.bcbsma.Objects;

import org.junit.Assert;

public class Practitioner {
	String providerNumber = null;
	String NPI = null;
	String Prefix = null;
	String First_Name = null;
	String Middle_Initial = null;
	String Last_Name = null;
	String NameText = null;
	String Suffix = null;
	String Gender = null;
	String Email = null;
	String PhoneNumber = null;
	String Address = null;
//	String Address2 = null;
	String City = null;
	String State = null;
	String Zip = null;
	String Language1 = null;
	String Language2 = null;
	String Language3 = null;
	String Language4 = null;
	String Language5 = null;
	
	public Practitioner(){}
	
	public String getProviderNumber() {
		return providerNumber;
	}
	public void setProviderNumber(String providerNumber) {
		this.providerNumber = providerNumber;
	}
	public String getNPI() {
		return NPI;
	}
	public void setNPI(String nPI) {
		NPI = nPI;
	}
	public String getPrefix() {
		return Prefix;
	}
	public void setPrefix(String prefix) {
		Prefix = prefix;
	}
	public String getFirst_Name() {
		return First_Name;
	}
	public void setFirst_Name(String first_Name) {
		First_Name = first_Name;
	}
	public String getMiddle_Initial() {
		return Middle_Initial;
	}
	public void setMiddle_Initial(String middle_Initial) {
		Middle_Initial = middle_Initial;
	}
	public String getLast_Name() {
		return Last_Name;
	}
	public void setLast_Name(String last_Name) {
		Last_Name = last_Name;
	}
	public String getNameText() {
		return NameText;
	}
	public void setNameText(String nameText) {
		NameText = nameText;
	}
	public String getSuffix() {
		return Suffix;
	}
	public void setSuffix(String suffix) {
		Suffix = suffix;
	}
	public String getGender() {
		return Gender;
	}
	public void setGender(String gender) {
		Gender = gender;
	}
	public String getEmail() {
		return Email;
	}
	public void setEmail(String email) {
		Email = email;
	}
	public String getPhoneNumber() {
		return PhoneNumber;
	}
	public void setPhoneNumber(String phoneNumber) {
		PhoneNumber = phoneNumber;
	}
	public String getAddress() {
		return Address;
	}
	public void setAddress(String address) {
		Address = address;
	}
//	public String getAddress2() {
//		return Address2;
//	}
//	public void setAddress2(String address2) {
//		Address2 = address2;
//	}
	public String getCity() {
		return City;
	}
	public void setCity(String city) {
		City = city;
	}
	public String getState() {
		return State;
	}
	public void setState(String state) {
		State = state;
	}
	public String getZip() {
		return Zip;
	}
	public void setZip(String zip) {
		Zip = zip;
	}
	public String getLanguage1() {
		return Language1;
	}
	public void setLanguage1(String language1) {
		Language1 = language1;
	}
	public String getLanguage2() {
		return Language2;
	}
	public void setLanguage2(String language2) {
		Language2 = language2;
	}
	public String getLanguage3() {
		return Language3;
	}
	public void setLanguage3(String language3) {
		Language3 = language3;
	}
	public String getLanguage4() {
		return Language4;
	}
	public void setLanguage4(String language4) {
		Language4 = language4;
	}
	public String getLanguage5() {
		return Language5;
	}
	public void setLanguage5(String language5) {
		Language5 = language5;
	}
	
	public String toString(){
		String res = "Provider Number = " + this.providerNumber 
				+ " NPI = " + this.NPI
				+ " Prefix = " + this.Prefix
				+ " First Name = " + this.First_Name
				+ " Middle Initial = " + this.Middle_Initial
				+ " Last Name = " + this.Last_Name
				+ " Name Text = " + this.NameText
				+ " Suffix = " + this.Suffix
				+ " Gender = " + this.Gender
				+ " Email = " + this.Email
				+ " Phone Number = " + this.PhoneNumber
				+ " Address = " + this.Address
//				+ " Address2 = " + this.Address2
				+ " City = " + this.City
				+ " State = " + this.State
				+ " Zip = " + this.Zip
				+ " Lanugage1 = " + this.Language1
				+ " Language2 = " + this.Language2
				+ " Language3 = " + this.Language3
				+ " Language4 = " + this.Language4
				+ " Language5 = " + this.Language5;
		return res;
	}
	
	@Override
	public boolean equals(Object o){
		
		if (o == this){
			return true;
		}
		
		if (!(o instanceof Practitioner)){
			return false;
		}
		
		Practitioner p = (Practitioner) o;
		
		boolean res = true;
		
		if(providerNumber != null && p.providerNumber != null) { 
			res = res && providerNumber.equals(p.providerNumber);}
		
		else if (providerNumber == null && p.providerNumber == null) {
			res = res && true;}
		else { 
			res = false;}
		
		if(NPI != null && p.NPI != null) {
			res = res && NPI.equals(p.NPI);}
		else if(NPI == null && p.NPI == null) {
			res = res && true;}
		else {
			res = false;}
		if(Prefix != null && p.Prefix != null) {
			res = res && Prefix.equals(p.Prefix);}
		else if(NPI == null && p.NPI == null) {
			res = res && true;}
		else {
			res = false;}
		if(First_Name != null && p.First_Name != null) {
			res = res && First_Name.equals(p.First_Name);}
		else if(First_Name == null && p.First_Name == null) {
			res = res && true;}
		else {
			res = false;}
		if(Middle_Initial != null && p.Middle_Initial != null) {
			res = res && Middle_Initial.equals(p.Middle_Initial);}
		else if(Middle_Initial == null && p.Middle_Initial == null) { 
			res = res && true;}
		else {
			res = false;}
		if(Last_Name != null && p.Last_Name != null) {
			res = res && Last_Name.equals(p.Last_Name);}
		else if(Last_Name == null && p.Last_Name == null) { 
			res = res && true;}
		else {
			res = false;}
		
		if(NameText != null && p.NameText != null) {
			res = res && NameText.equals(p.NameText);}
		else if(NameText == null && p.NameText == null) {
			res = res && true;}
		else {
			res = false;}
		if(Suffix != null && p.Suffix != null) {
			res = res && Suffix.equals(p.Suffix);}
		else if(Suffix == null && p.Suffix == null) {
			res = res && true;}
		else {
			res = false;}
		if(Gender != null && p.Gender != null) {
			res=res || Gender.equals(p.Gender);
		}
		else if(Gender == null && p.Gender == null) {
			res = res && true;}
		else {
			res = false;}
		if(Email != null && p.Email != null) {
			res = res && Email.equals(p.Email);}
		else if(Email == null && p.Email == null) { 
			res = res && true;}
		else {
			res = false;}
		if(PhoneNumber != null && p.PhoneNumber != null) {
			res = res && PhoneNumber.equals(p.PhoneNumber);}
		else if(PhoneNumber == null && p.PhoneNumber == null) {
			res = res && true;}
		else {
			res = false;}
		if(Address != null && p.Address != null) {
			res = res && Address.equals(p.Address);}
		else if(Address == null && p.Address == null) {
			res = res && true;}
		else {
			res = false;}
		/*if(Address2 != null && p.Address2 != null)
			res = res && Address1.equals(p.Address1);
		else if(Address2 == null && p.Address2 == null)
			res = res && true;
		else
			res = false;*/
		
		if(City != null && p.City != null) {
			res = res && City.equals(p.City);}
		else if(City == null && p.City == null) { 
			res = res && true;}
		else {
			res = false;}
		if(State != null && p.State != null) {
			res = res && State.equals(p.State);}
		else if(State == null && p.State == null) {
			res = res && true;}
		else {
			res = false;}
		if(Zip != null && p.Zip != null) {
			res = res && Zip.equals(p.Zip);}
		else if(Zip == null && p.Zip == null) {
			res = res && true;}
		else {
			res = false;}
		if(Language1 != null && p.Language1 != null) {
			res = res && Language1.equals(p.Language1);}
		else if(Language1 == null && p.Language1 == null) {
			res = res && true;}
		else {
			res = false;}
		if(Language2 != null && p.Language2 != null) {
			res = res && Language2.equals(p.Language2);}
		else if(Language2 == null && p.Language2 == null) {
			res = res && true;}
		else {
			res = false;}
		if(Language3 != null && p.Language3 != null) {
			res = res && Language3.equals(p.Language3);}
		else if(Language3 == null && p.Language3 == null) {
			res = res && true;}
		else {
			res = false;}
		if(Language4 != null && p.Language4 != null) {
			res = res && Language4.equals(p.Language4);}
		else if(Language4 == null && p.Language4 == null) {
			res = res && true;}
		else {
			res = false;}
		if(Language5 != null && p.Language5 != null) {
			res = res && Language5.equals(p.Language5);}
		else if(Language5 == null && p.Language5 == null) {
			res = res && true;}
		else {
			res = false;}
		
		return res;
	}
}
