/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.data_security_util;

import java.security.SecureRandom;

/**
 *
 * @author pneth
 */
public class VerificationCodeGenerator {
    
    public static String generateCode() {

        SecureRandom secureRandom = new SecureRandom(); //secure random object

        int sixDigitNumber = secureRandom.nextInt(1000000); //get the value between 0 - 1000000

        return String.format("%06d", sixDigitNumber);

    }
    
}
