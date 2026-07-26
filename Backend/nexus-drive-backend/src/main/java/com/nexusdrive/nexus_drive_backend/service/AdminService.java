/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.service;

import com.nexusdrive.nexus_drive_backend.data_security_util.DataSecurityUtil;
import com.nexusdrive.nexus_drive_backend.data_security_util.VerificationCodeGenerator;
import com.nexusdrive.nexus_drive_backend.entity.Admin;
import com.nexusdrive.nexus_drive_backend.enums.AuthStatus;
import com.nexusdrive.nexus_drive_backend.repository.AdminRepository;
import com.nexusdrive.nexus_drive_backend.util.BrevoMail;
import com.nexusdrive.nexus_drive_backend.util.JWTToken;
import java.time.LocalDateTime;
import java.time.Year;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 *
 * @author pneth
 */
@Service
public class AdminService {

    //connect adminRepo
    @Autowired
    private AdminRepository adminRepository;

    //connect adminRepo
    //connect brevo mail
    @Autowired
    private BrevoMail brevoMail;

    //connect brevo mail
    //jwt Token
    @Autowired
    private JWTToken jWTToken;

    //jwt Token
    //for getverificationCode
    public AuthStatus authenticateAdmin(String email, String password) {

        System.out.println("admin service call");

        //hash the email getting from client
        String emailHash = DataSecurityUtil.hash(email);

        String encryptEmail = DataSecurityUtil.encrypt(email);

        System.out.println("encruptEmailis :" + encryptEmail);

        System.out.println("hashEmail " + DataSecurityUtil.hash(email));

        System.out.println("hashPassword " + DataSecurityUtil.hashPassword(password));

        //hash the email getting from client
        //find the admin from the email
        Optional<Admin> adminOptional = adminRepository.findByAdminEmailHash(emailHash);

        //find the admin from the email
        //validate
        if (adminOptional.isPresent()) {

            //if admin find
            Admin admin = adminOptional.get(); //get the admin data from db

            //get the admin password hsh and mathc it if it quealt to our password form client
            boolean isMatch = DataSecurityUtil.verifyBCPassword(password, admin.getAdminPasswordHash());

            //get the admin password hsh and mathc it if it quealt to our password form client
            if (isMatch) {

                //if client pw and db pw match
                System.out.println("Admin data verify success");

                //generate the verification code
                String verificationCode = VerificationCodeGenerator.generateCode();

                String hashVerificationCode = DataSecurityUtil.hash(verificationCode);

                if (verificationCode != null) {

                    //if verification code generated
                    //set expire time to verification code to current time + 2min
                    LocalDateTime vCodeExpireTime = LocalDateTime.now().plusMinutes(3);

                    //set expire time to verification code to current time + 2min
                    //save the data to database
                    admin.setAdminVerificationCodeHash(hashVerificationCode);
                    admin.setVerificationCodeExpiry(vCodeExpireTime);

                    adminRepository.save(admin);
                    System.out.println("database updated success: " + hashVerificationCode + "" + vCodeExpireTime);

                    //save the data to database  
                    //send the mail
                    int currentYear = Year.now().getValue();

                    String subject = "Nexus Drive - Administrator Login Security Code";

                    String htmlContent = "<!DOCTYPE html>"
                            + "<html lang='en'>"
                            + "<body style='margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f7f6;'>"
                            + "    <table border='0' cellpadding='0' cellspacing='0' width='100%'>"
                            + "        <tr>"
                            + "            <td style='padding: 40px 0;'>"
                            + "                <table align='center' border='0' cellpadding='0' cellspacing='0' width='550' style='border-collapse: collapse; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;'>"
                            + "                    <tr style='background-color: #1e3a8a; color: #ffffff; text-align: center;'>"
                            + "                        <td style='padding: 35px 20px;'>"
                            + "                            <h1 style='margin: 0; font-size: 24px; font-weight: bold; letter-spacing: 1px;'>NEXUS DRIVE SECURITY</h1>"
                            + "                        </td>"
                            + "                    </tr>"
                            + "                    <tr>"
                            + "                        <td style='padding: 40px 30px;'>"
                            + "                            <h2 style='margin: 0 0 15px 0; font-size: 20px; color: #1e293b;'>Hello Administrator,</h2>"
                            + "                            <p style='margin: 0 0 25px 0; font-size: 15px; line-height: 1.6; color: #475569;'>Please use the following single-use authorization code to verify your identity.</p>"
                            + "                            <table align='center' border='0' cellpadding='0' cellspacing='0' style='background-color: #f1f5f9; border: 1px dashed #cbd5e1; border-radius: 8px; width: 100%; text-align: center;'>"
                            + "                                <tr>"
                            + "                                    <td style='padding: 25px 10px;'>"
                            + "                                        <span style='font-size: 36px; font-weight: bold; color: #1d4ed8; letter-spacing: 6px; font-family: monospace;'>" + verificationCode + "</span>"
                            + "                                    </td>"
                            + "                                </tr>"
                            + "                            </table>"
                            + "                            <p style='margin: 25px 0 0 0; font-size: 13px; line-height: 1.5; color: #64748b; font-style: italic;'><strong>Security Notice:</strong> Do not share this code with anyone. Valid for 3 minutes.</p>"
                            + "                        </td>"
                            + "                    </tr>"
                            + "                    <tr style='background-color: #f8fafc; color: #94a3b8; text-align: center; border-top: 1px solid #f1f5f9;'>"
                            + "                        <td style='padding: 20px 30px;'>"
                            + "                            <p style='margin: 0; font-size: 12px;'>&copy; " + currentYear + " Life Systems Incorporated. All rights reserved.</p>"
                            + "                        </td>"
                            + "                    </tr>"
                            + "                </table>"
                            + "            </td>"
                            + "        </tr>"
                            + "    </table>"
                            + "</body>"
                            + "</html>";

                    new Thread(() -> {

                        brevoMail.sendEmail(email, subject, htmlContent);

                        System.out.println("admin vc code send successfull");

                    }).start();

                    //send the mail
                } else {

                    return AuthStatus.VERIFICATION_CODE_NOT_FOUND;

                }

                return AuthStatus.SUCCESS;

            } else {

                return AuthStatus.INVALID_PASSWORD;

            }

        } else {

            return AuthStatus.ACCOUNT_NOT_FOUND;

        }

        //validate
    }

    //for getverificationCode
    //for loginToAdminAccount
    public AuthStatus adminAccountLogin(Object adminLoginData, Map<String, Object> responseContainer) {

        System.out.println("adminLoginService call");

        //get the data from object
        Map<String, Object> adminLoginDetails = (Map<String, Object>) adminLoginData;

        String adminVCode = adminLoginDetails.get("verificationCode").toString();
        String adminEmailAddress = adminLoginDetails.get("emailAddress").toString();
        String adminPassword = adminLoginDetails.get("password").toString();

        //get the data from object                
        //adminEncryptedData        
        String hashVerificationCode = DataSecurityUtil.hash(adminVCode).trim();
        String hashAdminEmailAddress = DataSecurityUtil.hash(adminEmailAddress).trim();

        //adminEncryptedData
        //check if this email belong to admin
        Optional<Admin> adminOptional = adminRepository.findByAdminEmailHash(hashAdminEmailAddress);

        //check if this email belong to admin
        //validation
        if (adminOptional.isPresent()) {

            //if find admin
            Admin admin = adminOptional.get();

            System.out.println("adminFound");

            //check if the password is equal to the hash password on db
            boolean isMatch = DataSecurityUtil.verifyBCPassword(adminPassword, admin.getAdminPasswordHash());

            //check if the password is equal to the hash password on db
            if (isMatch) {

                //if the data is same
                System.out.println("Password Match and all success");

                //check if the verification code is expire.
                if (admin.getVerificationCodeExpiry() == null || LocalDateTime.now().isAfter(admin.getVerificationCodeExpiry())) {

                    //if the time pass o column null, expire already
                    System.out.println("AuthCode expire");

                    return AuthStatus.VERIFICATION_CODE_EXPIRE;

                }

                //if not expire check db and vcode are same
                if (hashVerificationCode.equals(admin.getAdminVerificationCodeHash())) {

                    //if equal, null the expire set and return succs 200 OK, save data to db
                    admin.setAdminVerificationCodeHash(null);
                    admin.setVerificationCodeExpiry(null);

                    //generate the JWT Token
                    String generatedJWTToken = jWTToken.generateJWTToken(adminEmailAddress);

                    responseContainer.put("jwtToken", generatedJWTToken);

                    System.out.println("JWT Token generated and send to controller");

                    //generate the JWT Token
                    adminRepository.save(admin); //save data to db

                    System.out.println("Data base updated: admin login service");

                    return AuthStatus.SUCCESS; //redirect amdin to dashboard                    

                } else {

                    //if the vCode not equal
                    System.out.println("verifiocation code not found");

                    return AuthStatus.INVALID_OTP;

                }

                //if not expire check db and vcode are same
            } else {

                System.out.println("Admin account not found");

                return AuthStatus.INVALID_PASSWORD;

            }

        } else {

            System.out.println("Admin account not found");

            return AuthStatus.ACCOUNT_NOT_FOUND;

        }

        //validation                
    }

    //for loginToAdminAccount
    //for load admin data
    public List<Admin> adminDataLoadService(String adminEmailHash) {

        System.out.println("admin data load service call");

        try {

            //create list for store admin data
            List<Admin> adminDataList = new ArrayList<>();

            //create list for store admin data
            //get the admin data from adminHash and decrypt data
            Optional<Admin> adminOptionalData = adminRepository.findByAdminEmailHash(adminEmailHash); //get admin from hash            

            if (adminOptionalData.isPresent()) {

                //if data found
                Admin admin = adminOptionalData.get(); //get the admin data

                //get the encrypted admin email and decrypt it
                String encryptedEmail = admin.getAdminEmailAddress();

                String decryptedEmail = DataSecurityUtil.decrypt(encryptedEmail);

                //get the encrypted admin email and decrypt it
                //initilize new object o passed the data
                Admin decryptedAdminData = new Admin();

                decryptedAdminData.setAdminEmailAddress(decryptedEmail);
                decryptedAdminData.setId(admin.getId());
                decryptedAdminData.setTemporaryPassword(admin.isTemporaryPassword());

                //initilize new object o passed the data
                //set the new object to pass data
                adminDataList.add(decryptedAdminData);

                System.out.println("admin decrypted data pass success");

                //set the new object to pass data
            }

            //get the admin data from adminHash and decrypt data
            System.out.println("admin data loading success");

            return adminDataList;

        } catch (Exception e) {

            System.out.println("Error on loading admin data on service: " + e.getMessage());

            return null;

        }

    }

    //for load admin data
    //for update admin data
    public AuthStatus adminUpdateService(Object adminDataObj) {

        System.out.println("admin update service call");

        //get data from object
        
        Map<String, Object> adupdateReqData = (Map<String, Object>) adminDataObj;

        Object idObject = adupdateReqData.get("id"); //for id

        long adminId = (idObject instanceof Number) ? ((Number) idObject).longValue() : 0L;

        String adminPeoEmail = adupdateReqData.get("adminEmail").toString();

        String currentPassword = adupdateReqData.get("admiCurrentPassword").toString();

        String newPassword = adupdateReqData.get("adminNewPassword").toString();

        //get data from object
        //data convert
        String hashAdminEmail = DataSecurityUtil.hash(adminPeoEmail);

        String hashAdminCurrentPw = DataSecurityUtil.hashPassword(currentPassword);

        String hashNewAdminPw = DataSecurityUtil.hashPassword(newPassword);

        //data convert
        
        //get the admin and check data
        
        try {

            Optional<Admin> adminOptional = adminRepository.findByAdminEmailHash(hashAdminEmail);

            if (adminOptional.isPresent()) {

                //if admin found, get the admin data to verify
                Admin admin = adminOptional.get(); //get the admin data

                boolean isMatch = DataSecurityUtil.verifyBCPassword(currentPassword, admin.getAdminPasswordHash()); //check if the current hash equal to the db hash

                if (isMatch) {

                    //if password match, check the current password and new is equal for 2step
                    if (hashNewAdminPw.equals(hashAdminCurrentPw)) {

                        System.out.println("same password cant be updare");

                        return AuthStatus.SAME_PASSWORD;

                    }

                    //if password match, check the current password and new is equal for 2step
                    //if not match, update pw
                    if (hashNewAdminPw != null && !hashNewAdminPw.trim().isEmpty()) {

                        admin.setAdminPasswordHash(hashNewAdminPw);

                        System.out.println("admin password set success");

                    }

                    adminRepository.save(admin);

                    System.out.println("admin updated success");

                    return AuthStatus.SUCCESS;

                    //if not match, update pw
                } else {

                    return AuthStatus.INVALID_PASSWORD;

                }

                //if admin found, get the admin data to verify
            } else {

                return AuthStatus.ACCOUNT_NOT_FOUND;

            }

        } catch (Exception e) {
            
            System.out.println("unexpencted server error occured: "+e.getMessage());
            
            return AuthStatus.UNEXPECTED_SERVERERROR;
            
        }

        //get the admin and check data
    }

    //for update admin data
    
    //for force reset password
    
    public AuthStatus forcedResetPasswordService(Object forcedResetData){
        
        System.out.println("forcedResetPassword service call");        
        
        //get data from object
        
        Map<String, Object> passwordForcedresetData = (Map<String, Object>) forcedResetData;
        
        String logedAdminMail = passwordForcedresetData.get("adminEmailAddress").toString();
        
        String newPassword = passwordForcedresetData.get("newPassword").toString();
        
        String confirmPassword = passwordForcedresetData.get("confirmPassword").toString();
        
        //get data from object
        
        //convert data to hash
        
        String hashLogedEmailAddress = DataSecurityUtil.hash(logedAdminMail);
        
        String hashNewPassword = DataSecurityUtil.hashPassword(newPassword);
        
        String hashConfirmPassword = DataSecurityUtil.hashPassword(confirmPassword);
        
        //convert data to hash
        
        //check the admin
        
        Optional<Admin> adminOptional = adminRepository.findByAdminEmailHash(hashLogedEmailAddress);
        
        if (adminOptional.isPresent()) {
            
            //if admin login success get the admin current password
            
            Admin admin = adminOptional.get(); //get admin data
            
            if (confirmPassword.equals(newPassword)) {
                
                //if equal, get the admin data and check if the password are match
                
                System.out.println("hashconPW: "+hashConfirmPassword+" "+"hashNewPw: "+hashNewPassword);
                
                boolean isPasswordMatch = DataSecurityUtil.verifyBCPassword(confirmPassword, admin.getAdminPasswordHash()); //check if the confirm password match for curent password
                
                //if equal, get the admin data and check if the password are match
                
                if (isPasswordMatch) {
                    
                    System.out.println("current password match, stop the update process");
                    
                    return AuthStatus.SAME_PASSWORD;
                    
                }                                
                
                //if not update password
                
                admin.setAdminPasswordHash(hashConfirmPassword);
                
                admin.setTemporaryPassword(false);
                
                adminRepository.save(admin);
                
                System.out.println("admin updaet success: forced reset password");
                
                return AuthStatus.SUCCESS;
                
            }else{
                
                //not equal
                
                 System.out.println("hashconPW: "+hashConfirmPassword+" "+"hashNewPw: "+hashNewPassword);
                
                return AuthStatus.INVALID_PASSWORD; //enter the same password request
                
            }
            
            //if admin login success get the admin current password
            
        }else{
            
            //if no admin
            
            System.out.println("admin account not found: forced reset service");
            
            return AuthStatus.ACCOUNT_NOT_FOUND;
            
        }
        
        //check the admin
        
    }
    
    //for force reset password
    
}
