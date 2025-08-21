package com.example.gym.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.gym.model.PaymentStatus;
import com.example.gym.service.PaymentStatusService;

@CrossOrigin
@RestController
@RequestMapping("/PaymentStatus")
public class PaymentStatusController {

    @Autowired
    private PaymentStatusService paymentStatusService;

    @PostMapping("/checkPaymentStatus")
    public String checkPaymentStatus(@RequestParam String username)
    {
        return paymentStatusService.checkPaymentStatus(username);
    }

    @PostMapping("/setPaymentStatus")
    public String setPaymentStatus(@RequestBody PaymentStatus paymentStatus){
        return paymentStatusService.setPaymentStatus(paymentStatus);
    }

    @GetMapping("/getSubscribers")
    public List<PaymentStatus> getSubscribers(){

        return paymentStatusService.getSubscribers();
    }

    @DeleteMapping("/deleteSubscriber/{username}")
        public void deletePaymentStatus(@PathVariable String username){
            paymentStatusService.deleteSubscriber(username);
        }
}
