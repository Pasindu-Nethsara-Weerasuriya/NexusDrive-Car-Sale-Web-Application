/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.service;

import com.nexusdrive.nexus_drive_backend.entity.VehicleAvailableStatus;
import com.nexusdrive.nexus_drive_backend.repository.AvailabilityRepository;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 *
 * @author pneth
 */
@Service
public class LoadVehicleAvailabilityStatusService {             
    
    @Autowired
    private AvailabilityRepository availabilityRepository;
    
    public List<VehicleAvailableStatus> loadAllAvailabilityStatus() {
        
        System.out.println("Load Vehicle availability status service call");
        
        //get the all available status
        
        try {
            
            //get the all data from availability through repository
            
            List<VehicleAvailableStatus> availableStatuses = availabilityRepository.findAll();
            
            System.out.println("load the vehicle availabilities");
            
            return availableStatuses; //return the list
            
            //get the all data from availability through repository
            
        } catch (Exception e) {
            
            System.out.println("Error on Loading available status in available status service: "+e.getMessage());

            return null;
            
        }
        
        //get the all available status                
        
    }
    
}
