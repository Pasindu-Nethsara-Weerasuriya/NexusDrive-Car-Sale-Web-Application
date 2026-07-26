/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.repository;

import com.nexusdrive.nexus_drive_backend.entity.CustomerFeedback;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 *
 * @author pneth
 */
public interface CustomerFeedbackRepository extends JpaRepository<CustomerFeedback, Long>{
    
    Optional<CustomerFeedback>findByCustomerFeedbackNameIgnoreCase(String customerFeedbackName);
    boolean  existsByCustomerFeedbackNameIgnoreCase(String customerFeedbackName);
    
}
