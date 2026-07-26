/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.service.clientService;

import com.nexusdrive.nexus_drive_backend.entity.Vehicle;
import com.nexusdrive.nexus_drive_backend.repository.VehicleRepository;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 *
 * @author pneth
 */

@Service
public class ClientVehicleService {
    
    @Autowired
    private VehicleRepository vehicleRepository;
    
    //get vehicle list
    public List<Vehicle> loadAllCleintVehicle() {

        System.out.println("loadAll vehicle service call");

        //get all vehicleData
        try {

            List<Vehicle> allVehicleData = vehicleRepository.findAll(); //get all vehicle data

            System.out.println("All vehicle data laoding success");

            return allVehicleData;

        } catch (Exception e) {

            System.out.println("Error on loading all vehicle data in Vehicle service" + e.getMessage());

            return null;
        }

        //get all vehicleData           
    }

    //get vehicle list
    
}
