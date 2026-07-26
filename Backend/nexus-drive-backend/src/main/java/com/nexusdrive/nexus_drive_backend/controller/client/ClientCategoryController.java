/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.controller.client;

import com.nexusdrive.nexus_drive_backend.data_security_util.DataSecurityUtil;
import com.nexusdrive.nexus_drive_backend.entity.Admin;
import com.nexusdrive.nexus_drive_backend.entity.VehicleCategory;
import com.nexusdrive.nexus_drive_backend.service.clientService.ClientCategoryService;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author pneth
 */

@RestController
@RequestMapping("/api/client")
public class ClientCategoryController {
    
    @Autowired
    private ClientCategoryService clientCategoryService;
    
    @PostMapping("/loadClientCategoryData")
    public ResponseEntity<Map<String, Object>> loadAllCategories() {

        System.out.println("Call the load categories controller");

        //for response
        Map<String, Object> response = new HashMap<>();

        response.put("status", false);

        //for response
        
        //send to service
        try {

            List<VehicleCategory> loadAllCategories = clientCategoryService.loadAllClientCategory();

            //send to service
            //get the data from service                
            if (loadAllCategories != null) {

                //if all categories load success
                response.put("status", true);
                response.put("message", "1");
                response.put("categoriesList", loadAllCategories);

                return ResponseEntity.ok(response);

            } else {

                //if data null
                response.put("status", false);
                response.put("message", "Faild to retrice categories, Please try again later Or Contact Support");

                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);

            }

            //get the data from service
            
        } catch (Exception e) {

            response.put("status", false);
            response.put("message", "An unexpected server error occured, Please try again later Or Contact Support");
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
            
        }

    }

    //load cat
    
}
