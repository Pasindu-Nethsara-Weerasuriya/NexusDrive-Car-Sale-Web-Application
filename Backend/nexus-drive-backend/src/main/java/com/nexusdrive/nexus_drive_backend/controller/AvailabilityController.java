/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.controller;

import com.nexusdrive.nexus_drive_backend.data_security_util.DataSecurityUtil;
import com.nexusdrive.nexus_drive_backend.entity.Admin;
import com.nexusdrive.nexus_drive_backend.entity.VehicleAvailableStatus;
import com.nexusdrive.nexus_drive_backend.repository.AdminRepository;
import com.nexusdrive.nexus_drive_backend.service.LoadVehicleAvailabilityStatusService;
import com.nexusdrive.nexus_drive_backend.util.JWTToken;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author pneth
 */

@RestController
@RequestMapping("/api")
public class AvailabilityController {
    
    @Autowired
    private JWTToken jWTToken;
    
    @Autowired
    private AdminRepository adminRepository;
    
    @Autowired
    private LoadVehicleAvailabilityStatusService loadVehicleAvailabilityStatusService;
    
    @PostMapping("/loadVehicleAvailabilityData")
    public ResponseEntity<Map<String, Object>> loadVehicleAvailabilityController(@CookieValue(name = "auth_token", required = false) String adminAuthToken){
        
        System.out.println("call the load avStatus controller");
        
        //for response
        
        Map<String, Object> response = new HashMap<>();
        
        response.put("status", false);
        
        //for response
        
        //check if the admin token is null
        
        if (adminAuthToken == null || adminAuthToken.isEmpty()) {
            
            response.put("status", false);
            response.put("message", "Unauthorized access, No admin token found");
            
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
            
        }
        
        //check if the admin token is null
        
        //get the adminToken form token
        
        String adminEmail = jWTToken.extractEmail(adminAuthToken);
        
        //get the adminToken form token
        
        //check if the email found or not
        
        if (adminEmail == null || adminEmail.isEmpty()) {
            
            //if no email found
            
            response.put("status", false);
            response.put("message", "Invalid token or Expired session, Try again later or Login to account again");
            
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
        }
        
        //check if the email found or not
        
        //check if the admin is registered
        
        String hashAdminEmail = DataSecurityUtil.hash(adminEmail);
        
        Optional<Admin> adminOptional = adminRepository.findByAdminEmailHash(hashAdminEmail);
        
        if (!adminOptional.isPresent()) {
            
            //if admin not found
            
            response.put("status", false);
            response.put("message", "Access denied, This admin is nolonger registered in the system");
            
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);            
            
        }
        
        //check if the admin is registered
        
        //if admin registered and valid
        
        try {
            
            //send data to services
            
            List<VehicleAvailableStatus> vehicleAvailableStatuses = loadVehicleAvailabilityStatusService.loadAllAvailabilityStatus();
            
            //send data to services
            
            //validation
            
            if (vehicleAvailableStatuses != null) {
                
                //if data not null, found data
                
                response.put("status", true);
                response.put("message", "1");
                
                response.put("vehicleAvailabilityList", vehicleAvailableStatuses); //send data list to client
                
                return ResponseEntity.ok(response);
                
            }else{
                
                //if data null
                
                response.put("status", false);
                response.put("message", "Faild to load Vehicle availability status, Please try again later or Contact support");
                
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
                
            }
            
            //validation
            
        } catch (Exception e) {
            
            response.put("status", false);
            response.put("message", "An unexpected server error occured, Please try again later Or Contact Support");
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
            
        }
        
        //if admin registered and valid                
        
    }
    
}
