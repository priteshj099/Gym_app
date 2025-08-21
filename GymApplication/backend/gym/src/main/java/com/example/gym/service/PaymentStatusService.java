package com.example.gym.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.gym.model.PaymentStatus;
import com.example.gym.repository.PaymentStatusRepository;

@Service
public class PaymentStatusService {

    @Autowired
    private PaymentStatusRepository paymentStatusRepository;

    public String checkPaymentStatus(String username) {

        if(paymentStatusRepository.existsById(username))
        {
            return "subscriber";
        }
        else{
            return "not a subscriber";
        }
    }

    public String setPaymentStatus(PaymentStatus paymentStatus) {

        if(paymentStatusRepository.existsById(paymentStatus.getUsername())){
            return "already a subcriber";
        }
        else{
            paymentStatusRepository.save(paymentStatus);
            return "paymentStatus updated";
        }
    }

    public List<PaymentStatus> getSubscribers() {

        return paymentStatusRepository.findAll();
    }

    public void deleteSubscriber(String username) {
        paymentStatusRepository.deleteById(username);
    }
}
