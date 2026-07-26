/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.service.clientService;

import com.nexusdrive.nexus_drive_backend.entity.VehicleCategory;
import com.nexusdrive.nexus_drive_backend.repository.CategoryRepository;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 *
 * @author pneth
 */

@Service
public class ClientCategoryService {
    
    @Autowired
    private CategoryRepository categoryRepository;
    
    //load all category
    public List<VehicleCategory> loadAllClientCategory() {

        System.out.println("load all category service call");

        //get the all category data
        try {

            //get the cat and store in the ListArray
            List<VehicleCategory> allCatList = categoryRepository.findAll(); //get all

            System.out.println("load all categories");

            return allCatList; //return the list

        } catch (Exception e) {

            System.out.println("Error on Loading categories in Category Service: " + e.getMessage());

            return null;

        }

        //get the all category data                
    }

    //load all category
    
}
