package com.example.gym.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.example.gym.model.User;
import com.example.gym.repository.UserRepository;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private QRCodeService qrCodeService;

    public String setUser(User user){
    if(userRepository.findByUsername(user.getUsername()) != null) {
        return "notsaved";
    } else {
        userRepository.save(user);

        try {
            qrCodeService.generateQRCode(user.getUsername());
        } catch (Exception e) {
            e.printStackTrace();
            return "saved_but_qr_failed";
        }

        return "saved";
    }
}

    public ResponseEntity<String> checkAuth(String username,String password,String loginType){
        User forCheck = userRepository.findByUsername(username);

        if (forCheck != null && loginType.equalsIgnoreCase(forCheck.getLoginType())) {
            if(password.equals(forCheck.getPassword())) {
                return ResponseEntity.ok("User found");
            }
            return ResponseEntity.ok("Enter Correct Password");
        } else {
            return ResponseEntity.ok("User not found");
        }
    }

    public List<User> getRegisteredUsers() {
        return userRepository.findAll();
    }

    public void deleteRegisteredUser(String username) {
        userRepository.deleteById(username);
    }
}
