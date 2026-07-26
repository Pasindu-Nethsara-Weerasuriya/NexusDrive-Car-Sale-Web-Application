/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.controller;

import com.nexusdrive.nexus_drive_backend.data_security_util.DataSecurityUtil;
import com.nexusdrive.nexus_drive_backend.entity.Admin;
import com.nexusdrive.nexus_drive_backend.enums.AuthStatus;
import com.nexusdrive.nexus_drive_backend.repository.AdminRepository;
import com.nexusdrive.nexus_drive_backend.service.AdminService;
import com.nexusdrive.nexus_drive_backend.util.JWTToken;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author pneth
 */
@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class AdminController {

    @Autowired
    private AdminService adminService;

    @Autowired
    private JWTToken jWTToken;

    @Autowired
    private AdminRepository adminRepository;

    //for request verificationCode
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> requestVerificationCode(@RequestBody Object loginData) {

        System.out.println("Login call in admin login");

        //return the response as map
        //for response
        Map<String, Object> response = new HashMap<>();

        response.put("status", false);

        //for response
        //get the data
        @SuppressWarnings("unchecked")
        Map<String, Object> requestAdminVerificationCodeData = (Map<String, Object>) loginData;

        String adminEmailAddress = requestAdminVerificationCodeData.get("currentEmail").toString();

        String adminPassword = requestAdminVerificationCodeData.get("currentPassword").toString();

        //get the data
        //send data to services class
        AuthStatus authStatus = adminService.authenticateAdmin(adminEmailAddress, adminPassword);

        //send data to services class
        //validation
        switch (authStatus) {

            case SUCCESS:

                //if successfully found admin
                response.put("status", true);
                response.put("message", "1"); //admin verification code send successfully

                return ResponseEntity.ok(response); //http 200 OK                

            case INVALID_PASSWORD:

                response.put("status", false);
                response.put("message", "Invalid Password"); //Invalid password
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response); //Http 401 unauthorized

            case ACCOUNT_NOT_FOUND:

                response.put("status", false);
                response.put("message", "Account not found"); //Account not found
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response); //http 404 not found

            default:

                response.put("status", false);
                response.put("message", "Unexpected error ocured"); //unexpected error occured
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response); // http 500 server error
        }

        //validation
    }

    //for request verificationCode
    //for signInToAccount
    @PostMapping("/signIntoAccount")
    public ResponseEntity<Map<String, Object>> loginToAccount(@RequestBody Object adminLoginData) {

        System.out.println("adminSignInAccount call");

        //for response
        Map<String, Object> response = new HashMap<>();

        response.put("status", false);

        //for response
        //get the data from Object
        Map<String, Object> adminLoginRequestData = (Map<String, Object>) adminLoginData;

        String adminLoginverificationCode = adminLoginRequestData.get("verificationCode").toString();

        String adminLoginEmail = adminLoginRequestData.get("emailAddress").toString();

        String adminLoginPassword = adminLoginRequestData.get("password").toString();

        //get the data from Object
        //validation
        if (adminLoginverificationCode.isEmpty()) {

            response.put("message", "Please enter the verification code");

            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);

        }

        if (adminLoginverificationCode.length() < 0 || adminLoginverificationCode.length() > 6) {

            response.put("message", "Please enter the six digit verification code");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);

        }

        if (adminLoginEmail.isEmpty()) {

            response.put("message", "Please enter the admin email address");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);

        }

        if (adminLoginEmail.length() < 6 || adminLoginEmail.length() > 100) {

            response.put("message", "Admin email must be between 6 - 100 characters only");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);

        }

        if (adminLoginPassword.isEmpty()) {

            response.put("message", "Please enter the password");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);

        }

        if (adminLoginPassword.length() < 5 || adminLoginPassword.length() > 15) {

            response.put("message", "Password must between 5 - 15 characters only");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);

        }

        //if all clear send the data to server side
        Map<String, Object> serviceDataContainer = new HashMap<>();

        AuthStatus adminLoginAuthStatus = adminService.adminAccountLogin(adminLoginRequestData, serviceDataContainer);

        //validation
        switch (adminLoginAuthStatus) {

            case SUCCESS:

                response.put("status", true);
                response.put("message", "1"); //admin login success

                //get the jwt token and set the Httponly cookie from adminService
                String jwtToken = serviceDataContainer.get("jwtToken").toString();

                ResponseCookie responseCookie = ResponseCookie.from("auth_token", jwtToken).httpOnly(true).secure(false)
                        .path("/").maxAge(24 * 60 * 60).sameSite("Lax").build();

                //get the jwt token and set the Httponly cookie                
                return ResponseEntity.ok().header(HttpHeaders.SET_COOKIE, responseCookie.toString()).body(response);

            case VERIFICATION_CODE_EXPIRE:

                response.put("status", false);
                response.put("message", "Verification code expire,Please try again later"); //Invalid OTP Code

                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);

            case INVALID_OTP:

                response.put("status", false);
                response.put("message", "Invalid Verification Code, Try again later"); //Invalid OTP Code

                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);

            case ACCOUNT_NOT_FOUND:

                response.put("status", false);
                response.put("message", "Admin account not found"); //Admin Account not found

                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);

            case INVALID_PASSWORD:

                response.put("status", false);
                response.put("message", "Invalid password, Please double check your password"); //Invalid Password

                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);

            default:

                response.put("status", false);
                response.put("message", "Unexpected error occured, Please try again later"); //unexpected error occured

                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response); // http 500 server error
        }

    }

    //for signInToAccount
    //for load admin data
    @PostMapping("/loadAdminData")
    public ResponseEntity<Map<String, Object>> loadAdminData(@CookieValue(name = "auth_token", required = false) String adminAuthToken) {

        System.out.println("loadAdmin data controller call");

        //for response
        Map<String, Object> response = new HashMap<>();

        response.put("status", false);

        //for response
        //admin validation
        if (adminAuthToken == null || adminAuthToken.isEmpty()) {

            //check if the admin auth tokne null or empty
            response.put("status", false);
            response.put("message", "Unauthorized access. No admin token found");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);

        }

        String adminEmail = jWTToken.extractEmail(adminAuthToken); //extract email from token

        if (adminEmail == null || adminEmail.isEmpty()) {

            //if no email found
            response.put("status", false);
            response.put("message", "Invalid token or Expired session, Try again later or Login to account again");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);

        }

        String adminEmailHash = DataSecurityUtil.hash(adminEmail);

        Optional<Admin> adminOptional = adminRepository.findByAdminEmailHash(adminEmailHash); //get admin by email hash

        if (!adminOptional.isPresent()) {

            //if admin not registered
            response.put("status", false);
            response.put("message", "Access denied, This admin is nolonger registered in to system");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);

        }

        //admin validation
        try {

            //if admin reguistered
            //send request to service side
            List<Admin> adminDataList = adminService.adminDataLoadService(adminEmailHash);

            //send request to service side
            //validation
            if (adminDataList != null) {

                response.put("status", true);
                response.put("message", "1");
                response.put("adminDataList", adminDataList);
                
                response.put("isTemporary", adminOptional.get().isTemporaryPassword()); //get the temporary password column

                return ResponseEntity.ok(response); //return ok

            } else {

                response.put("status", false);
                response.put("message", "Fialed to load admin data, Please try again later Or Contact Support");

                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);

            }

            //validation
        } catch (Exception e) {

            response.put("status", false);
            response.put("message", "An unexpected server error occured, Please try again later Or Contact Support");

            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);

        }

    }

    //for load admin data
    //for admin data update
    @PostMapping("/updateAdminData")
    public ResponseEntity<Map<String, Object>> UpdateAdminData(@RequestBody Object adminUpdateData, @CookieValue(name = "auth_token", required = false) String adminAuthToken) {

        System.out.println("admin update data controller call success");

        //for response
        Map<String, Object> response = new HashMap<>();

        response.put("status", false);

        //for response
        //admin validation
        if (adminAuthToken == null || adminAuthToken.isEmpty()) {

            //check if the admin auth tokne null or empty
            response.put("status", false);
            response.put("message", "Unauthorized access. No admin token found");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);

        }

        String adminEmail = jWTToken.extractEmail(adminAuthToken); //extract email from token

        if (adminEmail == null || adminEmail.isEmpty()) {

            //if no email found
            response.put("status", false);
            response.put("message", "Invalid token or Expired session, Try again later or Login to account again");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);

        }

        String adminEmailHash = DataSecurityUtil.hash(adminEmail);

        Optional<Admin> adminOptional = adminRepository.findByAdminEmailHash(adminEmailHash); //get admin by email hash

        if (!adminOptional.isPresent()) {

            //if admin not registered
            response.put("status", false);
            response.put("message", "Access denied, This admin is nolonger registered in to system");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);

        }

        //admin validation
        //get data from object
        Map<String, Object> adupdateReqData = (Map<String, Object>) adminUpdateData;

        Object idObject = adupdateReqData.get("id"); //for id

        long adminId = (idObject instanceof Number) ? ((Number) idObject).longValue() : 0L;

        String adminPeoEmail = adupdateReqData.get("adminEmail").toString();
        String currentPassword = adupdateReqData.get("admiCurrentPassword").toString();
        String newPassword = adupdateReqData.get("adminNewPassword").toString();

        //get data from object
        try {

            //validation                        
            if (adminId <= 0) {

                response.put("status", false);
                response.put("message", "Invalid admin, Please login to account again");

                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);

            }

            if (adminPeoEmail == null || adminPeoEmail.isEmpty()) {

                response.put("status", false);
                response.put("message", "Please enter registered email address Or Login to account again");

                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);

            }

            if (currentPassword == null || currentPassword.isEmpty()) {

                response.put("status", false);
                response.put("message", "Please enter youre old password");

                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);

            }

            if (newPassword == null || newPassword.isEmpty()) {

                response.put("status", false);
                response.put("message", "Please enter your new password");

                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);

            }

            if (newPassword.equals(currentPassword)) {

                response.put("status", false);
                response.put("message", "New password can't be same ad your old password");

                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);

            }

            //validation
            //send data to service side
            AuthStatus adminUpdateAuth = adminService.adminUpdateService(adminUpdateData);

            //send data to service side
            //validation
            if (adminUpdateAuth != null) {

                //if admin updaete data not null
                switch (adminUpdateAuth) {

                    case SUCCESS:

                        response.put("status", true);
                        response.put("message", "1");

                        // Securely overwrite and destroy the httpOnly cookie from the server registry instantly
                        
                        ResponseCookie deleteCookie = ResponseCookie.from("auth_token", "").httpOnly(true).secure(false).path("/").maxAge(0).sameSite("Lax")
                                .build();

                        //Return response along with the cookie deletion header
                        
                        return ResponseEntity.ok().header(HttpHeaders.SET_COOKIE, deleteCookie.toString()).body(response);

                    case SAME_PASSWORD:

                        response.put("status", false);
                        response.put("message", "New password can't be same as old password");

                        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);

                    case INVALID_PASSWORD:

                        response.put("status", false);
                        response.put("message", "Invalid password, Please check your current password Or Contact Support for more details");

                        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);

                    case ACCOUNT_NOT_FOUND:

                        response.put("status", false);
                        response.put("message", "Admin account not found, Please check your admin email Or Contact support");

                        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);

                    case UNEXPECTED_SERVERERROR:

                        response.put("status", false);
                        response.put("message", "Server error occured while updating, Please try again later Or Contact support");

                        return ResponseEntity.status(HttpStatus.BAD_GATEWAY).body(response);

                    default:

                        response.put("status", false);
                        response.put("message", "Unexpected error occured, Please try again later"); //unexpected error occured

                        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
                        
                }

            } else {

                //if null
                response.put("status", false);
                response.put("message", "Admin data update fail, Please try again later Or Contact support");

                return ResponseEntity.status(HttpStatus.BAD_GATEWAY).body(response);

            }

            //validation
        } catch (Exception e) {
            
            response.put("status", false);
            response.put("message", "An unexpected server error occured, Please try again later Or Contact Support");
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
            
        }

    }

    //for admin data update
    
    //for forced password mutation loop
    
    @PostMapping("/forcedResetPassword")
    public ResponseEntity<Map<String, Object>> forcedResetPassword(@RequestBody Object forcedResetData, @CookieValue(name = "auth_token", required = false) String adminAuthToken) {
        
        System.out.println("Forced password reset credential mutation controller call");
        
        //for response
        Map<String, Object> response = new HashMap<>();
        response.put("status", false);
        //for response
        
        if (adminAuthToken == null || adminAuthToken.isEmpty()) {
            
            response.put("message", "Unauthorized context. Safe token missing.");
            
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
            
        }
        
        String adminEmail = jWTToken.extractEmail(adminAuthToken);
        
        if (adminEmail == null || adminEmail.isEmpty()) {
            
            response.put("message", "Session timeout registry context failure.");
            
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
            
        }
        
        String hashAdminEmail = DataSecurityUtil.hash(adminEmail);
        
        Optional<Admin> optionalAdmin = adminRepository.findByAdminEmailHash(hashAdminEmail);
        
        if (!optionalAdmin.isPresent()) {
            
            //if admin not registered
            response.put("status", false);
            response.put("message", "Access denied, This admin is nolonger registered in to system");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
            
        }
        
        //get data from object
        
        @SuppressWarnings("unchecked")                
        Map<String, Object> passwordForcedresetData = (Map<String, Object>) forcedResetData;
        
        String logedAdminMail = passwordForcedresetData.get("adminEmailAddress").toString();
        
        String newPassword = passwordForcedresetData.get("newPassword").toString();
        
        String confirmPassword = passwordForcedresetData.get("confirmPassword").toString();
        
        //get data from object
        
        //validation
        
        if (logedAdminMail == null || logedAdminMail.isEmpty()) {
            
            response.put("status", false);
            response.put("message", "Pleas login to admin account for use first attemp password reset");
            
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
            
        }
        
        if (newPassword == null || newPassword.isEmpty()) {
            
            response.put("status", false);
            response.put("message", "Please insert youre new password");
            
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
            
        }
        
        if (confirmPassword == null || confirmPassword.isEmpty()) {
            
            response.put("status", false);
            response.put("message", "Please confirm your new password");
            
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
            
        }
        
        if (!confirmPassword.equals(newPassword)) {
            
            //if confirm is not equal to new pw
            
            response.put("status", false);
            response.put("message", "Youre confirm password and new password does not match, Please re check password");
            
            System.out.println("confirm pw: "+confirmPassword+" "+"new pw: "+newPassword);
            
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
            
        }
        
        //validation
        
        try {
            
            //send data to server side
            
            AuthStatus forcedResetStatus = adminService.forcedResetPasswordService(forcedResetData);
            
            //send data to server side
            
            //validation
            if (forcedResetStatus != null) {
                
                switch (forcedResetStatus) {
                    
                    case SUCCESS:
                        
                        response.put("status", true);
                        response.put("message", "1"); // Success code node marker
                        
                        return ResponseEntity.ok(response);
                        
                    case SAME_PASSWORD:
                        
                        response.put("status", false);
                        response.put("message", "Please insert a new password for reset your password");
                        
                        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
                        
                    case INVALID_PASSWORD:
                        
                        response.put("status", false);
                        response.put("message", "New password and Confirm password does not match, Please enter the matching password");
                        
                        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
                        
                    case ACCOUNT_NOT_FOUND:
                        
                        response.put("status", false);
                        response.put("message", "Admin account not found, Please login to account Or Contact support");
                        
                        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
                        
                    default:
                        
                        response.put("status", false);
                        response.put("message", "Unexpected handling token intercepted.");
                        
                        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
                        
                }
                
            } else {
                
                response.put("status", false);
                response.put("message", "Internal ledger rewrite transactional failure on service.");
                
                return ResponseEntity.status(HttpStatus.BAD_GATEWAY).body(response);
                
            }
            //validation
            
        } catch (Exception e) {
            
            response.put("status", false);
            response.put("message", "An unexpected integration fault occurred: " + e.getMessage());
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
            
        }
        
    }
    
    //for forced password mutation loop
    
}
