/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.repository;

import com.nexusdrive.nexus_drive_backend.entity.Admin;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 *
 * @author pneth
 */
public interface AdminRepository extends JpaRepository<Admin, Long>{
    
    Optional<Admin> findByAdminEmailHash(String adminEmailHash);
    
}
