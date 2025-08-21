package com.example.gym.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.gym.model.ContactUs;
import com.example.gym.service.ContactUsService;

@CrossOrigin
@RestController
@RequestMapping("/contactus")
public class ContactUsController {

    @Autowired
    private ContactUsService contactUsService;

    @PostMapping("/info")
    public ResponseEntity<String> postContactInfo(@RequestBody ContactUs contactUs)
    {
        return contactUsService.postContactInfo(contactUs);
    }
}
