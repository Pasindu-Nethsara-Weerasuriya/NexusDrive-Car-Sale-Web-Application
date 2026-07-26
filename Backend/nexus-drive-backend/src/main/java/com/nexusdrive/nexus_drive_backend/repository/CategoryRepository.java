/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.repository;

import com.nexusdrive.nexus_drive_backend.entity.VehicleCategory;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 *
 * @author pneth
 */
public interface CategoryRepository extends JpaRepository<VehicleCategory, Long>{       
   
    Optional<VehicleCategory>findByCatNameIgnoreCase(String categoryName);
    Optional<VehicleCategory>findByCatId(Long catId);
    
}
