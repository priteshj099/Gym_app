package com.example.gym.model;

import java.time.LocalDate;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;

@Entity
public class User {

    @Id
    private String username;
    private String password;
    @JsonFormat(pattern = ("yyyy-MM-dd"))
    private LocalDate birthDate;
    private long mobileNumber;
    @JsonProperty("selectedUserType")
    private String loginType="member";

    //default constructor to avoid error when creating an empty User
    public User(){
    }

    //parameterrized constructor
    public User(String username, String password, LocalDate birthDate, long mobileNumber, String loginType){
        this.username = username;
        this.password = password;
        this.birthDate = birthDate;
        this.mobileNumber = mobileNumber;
        this.loginType = loginType;

    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public LocalDate getBirthDate() {
        return birthDate;
    }

    public void setBirthDate(LocalDate birthDate) {
        this.birthDate = birthDate;
    }

    public long getMobileNumber() {
        return mobileNumber;
    }

    public void setMobileNumber(long mobileNumber) {
        this.mobileNumber = mobileNumber;
    }

    public String getLoginType() {
        return loginType;
    }

    public void setLoginType(String loginType) {
        this.loginType = loginType;
    }

}
