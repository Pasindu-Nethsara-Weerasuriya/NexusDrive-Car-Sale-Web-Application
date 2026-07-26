/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.repository;

import com.nexusdrive.nexus_drive_backend.entity.VehicleAvailableStatus;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 *
 * @author pneth
 */
public interface AvailabilityRepository extends JpaRepository<VehicleAvailableStatus, Long>{
    
    Optional<VehicleAvailableStatus> findByStatusName(String availableStatusName);
    
}
