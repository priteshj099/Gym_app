package com.example.gym.controller;
import com.example.gym.service.AttendanceService;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.gym.model.Attendance;

@CrossOrigin
@RestController
@RequestMapping("/attendance")
public class AttendanceController {

    @Autowired
    private AttendanceService attendanceService;

    @PostMapping("/checkInStatus")
    public String setCheckInStatus(@RequestBody Attendance attendance){
        return attendanceService.setCheckInStatus(attendance.getUsername(),attendance);
    }

    @GetMapping("/getTodaysCheckins")
    public List<Attendance> getTodaysCheckins(){
        return attendanceService.getTodaysCheckins();
    }
}
