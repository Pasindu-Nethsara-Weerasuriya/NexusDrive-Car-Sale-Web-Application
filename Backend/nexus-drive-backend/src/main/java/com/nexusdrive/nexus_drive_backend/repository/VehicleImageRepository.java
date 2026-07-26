/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.repository;

import com.nexusdrive.nexus_drive_backend.entity.Vehicle;
import com.nexusdrive.nexus_drive_backend.entity.VehicleImage;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 *
 * @author pneth
 */
public interface VehicleImageRepository extends JpaRepository<VehicleImage, Long>{        
    
    Optional<VehicleImage> findByVehicle(Vehicle vehicle); //check if the vehicle has image
    
    List<VehicleImage> findByVehicleId(Long vehicleId); //get the all images for that vehicle
    
}
