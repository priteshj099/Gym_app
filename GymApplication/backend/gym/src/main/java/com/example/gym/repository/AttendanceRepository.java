package com.example.gym.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.gym.model.Attendance;

public interface AttendanceRepository extends JpaRepository<Attendance,Integer>{

    List<Attendance> findByUsernameAndCheckInDate(String username, LocalDate checkInDate);
    List<Attendance> findAllByCheckInDate(LocalDate checkInDate);
}
