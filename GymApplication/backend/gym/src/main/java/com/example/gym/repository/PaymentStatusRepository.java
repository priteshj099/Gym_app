package com.example.gym.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.gym.model.PaymentStatus;

public interface PaymentStatusRepository extends JpaRepository<PaymentStatus,String>{
    PaymentStatus findByUsername(String username);
}
