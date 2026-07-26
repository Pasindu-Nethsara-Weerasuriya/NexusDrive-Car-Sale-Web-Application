/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.dto;

import java.math.BigDecimal;
import lombok.Builder;
import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

/**
 *
 * @author pneth
 */

//this is DTO for vehicle

@Data
@Builder
public class VehicleServiceDTO {
    
    private String vehicleName;
    private String vehicleBrand;
    private String modelName;
    private String category;
    private Integer manufactureYear;
    private Integer capacity;
    private BigDecimal price;
    private Integer vehicleQuantity;
    private String status;
    private String vehicleDesc;
    private MultipartFile vehicleImage;
    
}
