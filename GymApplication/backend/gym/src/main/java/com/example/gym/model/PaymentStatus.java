package com.example.gym.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;

@Entity
public class PaymentStatus {

    @Id
    private String username;
    private long mobileNumber;
    private String paymentStatus;
    private int selectedPlanAmount;
    private String planType;


    public PaymentStatus(){
    }

    public PaymentStatus(String username,long mobileNumber,String paymentStatus,int selectedPlanAmount,String planType){

        this.username=username;
        this.mobileNumber=mobileNumber;
        this.paymentStatus=paymentStatus;
        this.selectedPlanAmount=selectedPlanAmount;
        this.planType=planType;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public long getMobileNumber() {
        return mobileNumber;
    }

    public void setMobileNumber(long mobileNumber) {
        this.mobileNumber = mobileNumber;
    }

    public String getPaymentStatus() {
        return paymentStatus;
    }

    public void setPaymentStatus(String paymentStatus) {
        this.paymentStatus = paymentStatus;
    }

    public int getSelectedPlanAmount() {
        return selectedPlanAmount;
    }

    public void setSelectedPlanAmount(int selectedPlanAmount) {
        this.selectedPlanAmount = selectedPlanAmount;
    }

    public String getPlanType() {
        return planType;
    }

    public void setPlanType(String planType) {
        this.planType = planType;
    }

}
