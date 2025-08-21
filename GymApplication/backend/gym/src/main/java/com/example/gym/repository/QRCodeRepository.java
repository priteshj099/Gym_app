package com.example.gym.repository;

import com.example.gym.model.QRCodeManager;
import org.springframework.data.jpa.repository.JpaRepository;

public interface QRCodeRepository extends JpaRepository<QRCodeManager, String> {
}
