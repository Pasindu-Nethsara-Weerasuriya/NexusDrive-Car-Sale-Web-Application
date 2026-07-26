/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Enum.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.enums;

/**
 *
 * @author pneth
 */
public enum AuthStatus {
    
    SUCCESS,
    INVALID_PASSWORD,
    ACCOUNT_NOT_FOUND,
    VERIFICATION_CODE_NOT_FOUND,
    INVALID_OTP,
    VERIFICATION_CODE_EXPIRE,
    EMPTY_EMAIL,
    EMPTY_VCODE,
    EMPTY_PASSWORD,
    SAME_PASSWORD,
    UNEXPECTED_SERVERERROR,
    
}
