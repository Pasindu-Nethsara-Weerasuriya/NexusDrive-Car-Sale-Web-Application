/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.math.BigDecimal;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 *
 * @author pneth
 */
@Entity
@Table(name = "vehicle")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Vehicle {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id", nullable = false)
    private Long id;
        
    @Column(name = "vehicle_name", nullable = false, length = 100)
    private String vehicleName;
    
    @Column(name = "vehicle_brand", nullable = false, length = 100)
    private String vehicleBrand;
    
    @Column(name = "vehicle_model", nullable = false, length = 100)
    private String vehicleModel;
    
    @Column(name = "vehicle_build_year", nullable = false)
    private Integer vehicleBuildYear;
    
    @Column(name = "vehicle_engine_capacity", nullable = false)
    private Integer vehicleEngineCapacity;
    
    @Column(name = "vehicle_price", nullable = false)
    private BigDecimal vehiclePrice;
    
    @Column(name = "vehicle_desc", nullable = false, columnDefinition = "TEXT")
    private String vehicleDesc;
    
    @Column(name = "vehicle_quantity", nullable = false)
    private Integer vehicleQuantity;
    
    @ManyToOne
    @JoinColumn(name = "vehicle_available_status_id", nullable = false)
    private VehicleAvailableStatus vehicleAvailableStatus;
    
    @ManyToOne
    @JoinColumn(name = "vehicle_category_cat_id", nullable = false)
    private VehicleCategory vehicleCategory;
    
    @ManyToOne
    @JoinColumn(name = "admin_id", nullable = false)
    private Admin admin;            
    
}
