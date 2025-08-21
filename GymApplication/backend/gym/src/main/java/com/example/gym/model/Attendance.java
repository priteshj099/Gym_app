package com.example.gym.model;

import java.time.LocalDate;
import java.time.LocalTime;

import com.fasterxml.jackson.annotation.JsonFormat;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Attendance {

    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private int Id;

    private String username;

    @JsonFormat(pattern = ("yyyy-MM-dd"))
    private LocalDate checkInDate;

    @JsonFormat(pattern = ("HH:mm:ss"))
    private LocalTime checkInTime;

    public Attendance(){
    }

    public Attendance(int Id,String username,LocalDate checkInDate,LocalTime checkInTime){
        this.Id=Id;
        this.username=username;
        this.checkInDate=checkInDate;
        this.checkInTime=checkInTime;
    }

    public int getId() {
        return Id;
    }

    public void setId(int id) {
        this.Id = id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public LocalDate getCheckInDate() {
        return checkInDate;
    }

    public void setCheckInDate(LocalDate checkInDate) {
        this.checkInDate = checkInDate;
    }

    public LocalTime getCheckInTime() {
        return checkInTime;
    }

    public void setCheckInTime(LocalTime checkInTime) {
        this.checkInTime = checkInTime;
    }
}
