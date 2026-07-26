/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.service;

import com.nexusdrive.nexus_drive_backend.controller.CategoryController;
import com.nexusdrive.nexus_drive_backend.entity.VehicleCategory;
import com.nexusdrive.nexus_drive_backend.enums.CategoryAuth;
import com.nexusdrive.nexus_drive_backend.repository.CategoryRepository;
import com.nexusdrive.nexus_drive_backend.repository.VehicleRepository;
import java.util.List;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 *
 * @author pneth
 */
@Service
public class CategoryService {

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private VehicleRepository vehicleRepository;

    //save new category
    public CategoryAuth saveNewCategory(String catName, String catId) {

        System.out.println("catNameis: " + catName + " catIdIs: " + catId);

        //validations
        if (catName == null) {

            return CategoryAuth.EMPTYFIELD;

        }

        //get the category name
        String categoryName = catName.toString().trim();
        String categoryId = catId;
        //get the category name

        if (categoryName.isEmpty()) {

            return CategoryAuth.EMPTYFIELD;

        }

        if (categoryName.length() < 1 || categoryName.length() > 70) {

            System.out.println("category length must be between 1 - 70 characters");

            return CategoryAuth.INVALIDCATEGORYLENGTH;

        }

        //check if the category is already exists
        if (categoryId == null || categoryId.trim().isEmpty()) {

            //if the catregory is already register but not want to edit
            Optional<VehicleCategory> categoryOptional = categoryRepository.findByCatNameIgnoreCase(categoryName);

            //check if the category is already exists
            if (categoryOptional.isPresent()) {

                //if the category is already exists
                System.out.println("This category is already in the table");

                return CategoryAuth.ALREADYINCAT;

            }

        }

        //validations
        //insert data to table
        try {

            //crate the new category object
            VehicleCategory category = new VehicleCategory();

            if (categoryId != null && !categoryId.trim().isEmpty()) {

                //if id not null and not empty it is old one, save it again without change id
                Long cateId = Long.parseLong(categoryId);

                if (cateId != 0) {

                    category.setCatId(cateId);

                }

            }

            category.setCatName(categoryName);

            //crate the new category object
            //save to the db
            categoryRepository.save(category);

            System.out.println("new category save to db: " + categoryName);

            return CategoryAuth.SUCCESS;

            //save to the db
        } catch (Exception e) {

            System.out.println("Error while saving category: " + e.getMessage());

            return CategoryAuth.UNEXPECTEDERROR;

        }

        //insert data to table
    }

    //save new category
    //load all category
    public List<VehicleCategory> loadAllCategory() {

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
    //for delete category
    public CategoryAuth deleteCategory(Long catId) {

        System.out.println("CategoryDeleteServiceCall: " + catId);

        //get the data
        Long categoryId = catId;

        //get the data
        //validations
        if (categoryId == null) {

            return CategoryAuth.EMPTYFIELD;

        }

        if (categoryId == 0) {

            return CategoryAuth.EMPTYFIELD;

        }

        //validations
        //check if there is any category from thisId
        try {

            Optional<VehicleCategory> categoryOptional = categoryRepository.findByCatId(catId);

            if (!categoryOptional.isPresent()) {

                //if cateIsNot found
                System.out.println("Category not found from id");

                return CategoryAuth.CATEGORYNOTFOUND;

            }

            VehicleCategory category = categoryOptional.get(); //if found category get that

            //check if there is any category from thisId
            
            //if catFound, check any vehicle hsa set this cat
            
            boolean isVehicleLinkedCat = vehicleRepository.existsByVehicleCategory(category);

            if (isVehicleLinkedCat) {

                System.out.println("vehicleLinkedToCategory");

                return CategoryAuth.VEHICLELINKEDTOCATEGORY;

            }

            //if catFound, check any vehicle hsa set this cat
            
            //if no link vehicle, delete the category
            
            categoryRepository.delete(category);

            return CategoryAuth.SUCCESS;

            //if no link vehicle, delete the category
            
        } catch (Exception e) {
            
            System.out.println("UnexpectedError occured");
            
            return CategoryAuth.UNEXPECTEDERROR;
            
        }        

    }

    //for delete category
}
