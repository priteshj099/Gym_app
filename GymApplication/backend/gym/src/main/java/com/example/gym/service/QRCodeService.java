package com.example.gym.service;

import com.example.gym.model.QRCodeManager;
import com.example.gym.repository.QRCodeRepository;
import com.google.zxing.BarcodeFormat;
import com.google.zxing.WriterException;
import com.google.zxing.client.j2se.MatrixToImageWriter;
import com.google.zxing.common.BitMatrix;
import com.google.zxing.qrcode.QRCodeWriter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.IOException;
import java.nio.file.FileSystems;
import java.nio.file.Path;

@Service
public class QRCodeService {

    private final QRCodeRepository qrCodeRepository;

    // 👇 This will read value from application.properties
    // Example: qrcode.storage.path=qrcodes
    @Value("${qrcode.storage.path:qrcodes}")
    private String qrCodeStoragePath;

    public QRCodeService(QRCodeRepository qrCodeRepository) {
        this.qrCodeRepository = qrCodeRepository;
    }

    /**
     * Generate QR Code for a username and save path into DB
     */
    public String generateQRCode(String username) throws WriterException, IOException {
        int width = 300;
        int height = 300;

        // Content inside QR Code → here we use username, but you can encode more info
        String qrContent = "Member Username: " + username;

        // Ensure directory exists
        File directory = new File(qrCodeStoragePath);
        if (!directory.exists()) {
            directory.mkdirs();
        }

        // File path → e.g., qrcodes/john_doe.png
        String qrFileName = username + "_qr.png";
        String qrFilePath = qrCodeStoragePath + "/" + qrFileName;

        // Generate QR Code using ZXing
        QRCodeWriter qrCodeWriter = new QRCodeWriter();
        BitMatrix bitMatrix = qrCodeWriter.encode(qrContent, BarcodeFormat.QR_CODE, width, height);
        Path path = FileSystems.getDefault().getPath(qrFilePath);
        MatrixToImageWriter.writeToPath(bitMatrix, "PNG", path);

        // Save into DB (username + file path)
        QRCodeManager qrCodeManager = new QRCodeManager();
        qrCodeManager.setUsername(username);
        qrCodeManager.setQrCodePath(qrFilePath);

        qrCodeRepository.save(qrCodeManager);

        return qrFilePath;
    }

    /**
     * Get QR code path for a given username
     */
    public String getQRCodePath(String username) {
        QRCodeManager qr = qrCodeRepository.findById(username).orElse(null);
        if (qr != null) {
            return qr.getQrCodePath();
        }
        return null;
    }
}
