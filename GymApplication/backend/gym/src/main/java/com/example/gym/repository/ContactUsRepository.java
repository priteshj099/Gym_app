package com.example.gym.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.gym.model.ContactUs;

public interface ContactUsRepository extends JpaRepository<ContactUs,Long>{
    
}
