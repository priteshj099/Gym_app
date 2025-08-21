package com.example.gym.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "qrcode_manager")  // Optional: custom table name
public class QRCodeManager {

    @Id
    private String username;   // Primary key (maps to User.username)

    private String qrCodePath; // Stores file path of QR image

    // Constructors
    public QRCodeManager() {}

    public QRCodeManager(String username, String qrCodePath) {
        this.username = username;
        this.qrCodePath = qrCodePath;
    }

    // Getters & Setters
    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getQrCodePath() {
        return qrCodePath;
    }

    public void setQrCodePath(String qrCodePath) {
        this.qrCodePath = qrCodePath;
    }
}
