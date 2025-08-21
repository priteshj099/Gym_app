package com.example.gym.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.example.gym.model.ContactUs;
import com.example.gym.repository.ContactUsRepository;

@Service
public class ContactUsService {

    @Autowired
    private ContactUsRepository contactUsRepository;

    public ResponseEntity<String> postContactInfo(ContactUs contactUs) {
        contactUsRepository.save(contactUs);
        return ResponseEntity.ok("Sent");
    }


}
