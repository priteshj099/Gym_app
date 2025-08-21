package com.example.gym.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.gym.model.User;
import com.example.gym.service.UserService;

@CrossOrigin
@RestController
@RequestMapping("/backend")
public class UserController {

    @Autowired
    private UserService userService;


    @PostMapping("/Register")
    public ResponseEntity<String> setUser(@RequestBody User user){

        String result=userService.setUser(user);
        if(result=="saved")
        {
            return ResponseEntity.ok("User Registered Successfully");
        }
        else
        {
            return ResponseEntity.ok("User Already Exist");
        }
    }

    @PostMapping("/Login")
    public ResponseEntity<String> checkAuth(@RequestBody User user){

        return userService.checkAuth(user.getUsername(),user.getPassword(),user.getLoginType());
    }

    @GetMapping("/getRegisteredUsers")
    public List<User> getRegisteredUsers(){

        return userService.getRegisteredUsers();
    }

    @DeleteMapping("/deleteRegisteredUser/{username}")
        public void deleteRegisteredUser(@PathVariable String username){
            userService.deleteRegisteredUser(username);
        }
    }
