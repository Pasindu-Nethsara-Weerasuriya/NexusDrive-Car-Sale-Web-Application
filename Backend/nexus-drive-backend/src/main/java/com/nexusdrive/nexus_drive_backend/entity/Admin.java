/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 *
 * @author pneth
 */
@Entity
@Table(name = "admin")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Admin {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;
    
    @Column(name = "admin_email_address", nullable = false)
    private String adminEmailAddress;
    
    @Column(name = "admin_email_hash", nullable = false, length = 255, unique = true)
    private String adminEmailHash;
    
    @Column(name = "admin_password_hash", nullable = false, length = 255)
    private String adminPasswordHash;
    
    @Column(name = "admin_verification_code_hash", nullable = true, length = 255)
    private String adminVerificationCodeHash;
    
    @Column(name = "verification_code_expiry", nullable = true)
    private LocalDateTime verificationCodeExpiry;
    
    @Column(name = "is_temporary_password", nullable = false, columnDefinition = "TINYINT")
    private boolean isTemporaryPassword = true; //set default true 0 false, 1true
    
}
