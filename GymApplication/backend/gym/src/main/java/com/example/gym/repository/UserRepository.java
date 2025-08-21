package com.example.gym.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.gym.model.User;

public interface UserRepository extends JpaRepository<User,String>{
     User findByUsername(String username);
}
