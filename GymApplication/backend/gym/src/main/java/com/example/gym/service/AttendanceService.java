package com.example.gym.service;

import java.time.LocalDate;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.gym.model.Attendance;
import com.example.gym.model.PaymentStatus;
import com.example.gym.repository.AttendanceRepository;
import com.example.gym.repository.PaymentStatusRepository;

@Service
public class AttendanceService {

    @Autowired
    private AttendanceRepository attendanceRepository;

    @Autowired
    private PaymentStatusRepository paymentStatusRepository;

 public String setCheckInStatus(String username, Attendance attendance) {
    PaymentStatus forCheck = paymentStatusRepository.findByUsername(username);

    // Fetch all records for that username and date
    List<Attendance> existing = attendanceRepository.findByUsernameAndCheckInDate(
            username, attendance.getCheckInDate()
    );

    if (forCheck != null) {
        if (!existing.isEmpty()) {
            return "Kitni baar ghusega bhai, din me ekbar ka hi paisa diya hai khabis ke";
        } else {
            attendanceRepository.save(attendance);
            return "Checked In Successfully";
        }
    } else {
        return "Abe newle, le le subscription kab tak ghusega free me";
    }
}

 public List<Attendance> getTodaysCheckins() {
    LocalDate today = LocalDate.now();
    List<Attendance> todaysdata=attendanceRepository.findAllByCheckInDate(today);
    return todaysdata;
 }

}
