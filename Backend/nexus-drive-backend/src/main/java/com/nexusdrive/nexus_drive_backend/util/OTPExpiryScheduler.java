/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.util;

import com.nexusdrive.nexus_drive_backend.entity.Admin;
import com.nexusdrive.nexus_drive_backend.repository.AdminRepository;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author pneth
 */

@Component
public class OTPExpiryScheduler {
    
    @Autowired
    private AdminRepository adminRepository;
    
    @Scheduled(fixedRate = 30000)
    @Transactional
    public void cleanExpireVerificationCodes() {
        
        LocalDateTime now = LocalDateTime.now();
        
        List<Admin> adminList = adminRepository.findAll(); //get the all admins
        
        boolean hasUpdates = false;
        
        for(Admin admin : adminList){

            if (admin.getVerificationCodeExpiry() != null && now.isAfter(admin.getVerificationCodeExpiry())) {
                
                //if admin vc code expire have and the expire code date past the expire time null the column
                
                admin.setAdminVerificationCodeHash(null);
                admin.setVerificationCodeExpiry(null);
                hasUpdates = true;
                
                System.out.println("admin vc code expire and set null");
                
            }
            
        }
        
        //check if the update set or not
        
        if (hasUpdates) {
            
            //if success update the db
            
            adminRepository.saveAll(adminList);
            
        }
        
        //check if the update set or not        
        
    }
    
}
