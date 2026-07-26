/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.controller;

import com.nexusdrive.nexus_drive_backend.data_security_util.DataSecurityUtil;
import com.nexusdrive.nexus_drive_backend.entity.Admin;
import com.nexusdrive.nexus_drive_backend.entity.VehicleCategory;
import com.nexusdrive.nexus_drive_backend.enums.CategoryAuth;
import static com.nexusdrive.nexus_drive_backend.enums.CategoryAuth.UNEXPECTEDERROR;
import com.nexusdrive.nexus_drive_backend.repository.AdminRepository;
import com.nexusdrive.nexus_drive_backend.service.CategoryService;
import com.nexusdrive.nexus_drive_backend.util.JWTToken;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author pneth
 */
@RestController
@RequestMapping("/api")
public class CategoryController {

    @Autowired
    private CategoryService categoryService;

    @Autowired
    private JWTToken jWTToken;

    @Autowired
    private AdminRepository adminRepository;

    //add new category
    @PostMapping("/addNewCategory")
    public ResponseEntity<Map<String, Object>> addNewCategory(@RequestBody Object newCatData, @CookieValue(name = "auth_token", required = false) String adminAuthToken) {

        System.out.println("addNewcategory controller call");

        //for response
        Map<String, Object> response = new HashMap<>();

        response.put("status", false);

        //for response
        //check if the adminIs login or token is correct
        if (adminAuthToken == null || adminAuthToken.isEmpty()) {

            //if not token or empty
            response.put("status", false);
            response.put("message", "Unauthorized access. No Admin token found");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response); //401

        }

        String adminEmail = jWTToken.extractEmail(adminAuthToken);//extract the email from token

        if (adminEmail == null || adminEmail.isEmpty()) {

            //if email null or is empty
            response.put("status", false);
            response.put("message", "Invalid or Expired session, Try again later or Login to account again");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);

        }

        //check if the adminIs login or token is correct
        //check if this admin is registered
        String hashAdminEmail = DataSecurityUtil.hash(adminEmail);

        Optional<Admin> isAdminregistered = adminRepository.findByAdminEmailHash(hashAdminEmail);

        if (!isAdminregistered.isPresent()) {

            //if admin not regostered
            response.put("status", false);
            response.put("message", "Access denied, This admin is nolonger registered in to system");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);

        }

        //check if this admin is registered       
        //for get the data
        @SuppressWarnings("unchecked")
        Map<String, Object> categoryData = (Map<String, Object>) newCatData;

        String catName = categoryData.get("categoryName").toString().trim();
        
        String catId = (categoryData.get("catId") != null && !categoryData.get("catId").toString().trim().isEmpty())? categoryData.get("catId").toString().trim() : null;
        
        //check if the category id is not null or empy if empty or null assign null

        System.out.println("newCatNameis: " + catName);

        //for get the data
        //send data to servicesSide                
        
        CategoryAuth categoryAuth = categoryService.saveNewCategory(catName, catId);

        //send data to servicesSide
        //chekc the response and returnthe response from catAuth
        switch (categoryAuth) {

            case SUCCESS:

                response.put("status", true);
                response.put("message", "1"); //Successfully added new cat

                return ResponseEntity.ok(response);

            case EMPTYFIELD:

                response.put("status", false);
                response.put("message", "Category name cannot be empty, Please enter the category name");

                return ResponseEntity.status(HttpStatus.NO_CONTENT).body(response);

            case INVALIDCATEGORYLENGTH:

                response.put("status", false);
                response.put("message", "Category name length must be between 1 - 70 characters long only");

                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);

            case ALREADYINCAT:

                response.put("status", false);
                response.put("message", "This category is already registerd, Please double check to verify");

                return ResponseEntity.status(HttpStatus.CONFLICT).body(response);

            case UNEXPECTEDERROR:
                
                response.put("status", false);
                response.put("message", "An unexpected error occured, Please try again later Or Contact support");
                
                return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body(response);
                
            default:

                response.put("status", false);
                response.put("message", "Unexpected Server error occured, Please try again later Or Contact Support");

                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }

        //chekc the response and returnthe response from catAuth
    }

    //add new category
    //load cat
    
    @PostMapping("/loadCategoryData")
    public ResponseEntity<Map<String, Object>> loadAllCategories(@CookieValue(name = "auth_token", required = false) String adminAuthtoken) {

        System.out.println("Call the load categories controller");

        //for response
        Map<String, Object> response = new HashMap<>();

        response.put("status", false);

        //for response
        //check the admin
        if (adminAuthtoken == null || adminAuthtoken.isEmpty()) {

            //check if the admin auth tokne null or empty
            response.put("status", false);
            response.put("message", "Unauthorized access. No admin token found");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);

        }

        //get the email from token and check
        String adminEmail = jWTToken.extractEmail(adminAuthtoken);

        //get the email from token and check
        if (adminEmail == null || adminEmail.isEmpty()) {

            //if no email found
            response.put("status", false);
            response.put("message", "Invalid token or Expired session, Try again later or Login to account again");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);

            //if no email found
        }

        //check if the admin is registered
        String hashAdminEmail = DataSecurityUtil.hash(adminEmail);

        Optional<Admin> isRegisteredAdmin = adminRepository.findByAdminEmailHash(hashAdminEmail);

        if (!isRegisteredAdmin.isPresent()) {

            //if admin not registered
            response.put("status", false);
            response.put("message", "Access denied, This admin is nolonger registered in to system");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
            
        }

        //check if the admin is registered
        //check the admin
        //send to service
        try {

            List<VehicleCategory> loadAllCategories = categoryService.loadAllCategory();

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
    
    //for deleteCategory
    
    @PostMapping("/deleteCategory")
    public ResponseEntity<Map<String, Object>> deleteCategory(@RequestBody Object catDeleteData, @CookieValue(name = "auth_token", required = false) String adminAuthToken) {
        
        System.out.println("Delete category controller called");
        
        //for response
        
        Map<String, Object> response = new HashMap<>();
        
        response.put("status", false);
        
        //for response
        
        //check the admin
        
        if (adminAuthToken == null || adminAuthToken.isEmpty()) {
            
            //if admin didnt have auth token
            
            response.put("status", false);
            response.put("message", "Unauthorized access. No admin token found");
            
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
            
        }
        
        //if token have, get email and check admin
        
        String adminAuthEmail = jWTToken.extractEmail(adminAuthToken);
        
        if (adminAuthEmail == null || adminAuthEmail.isEmpty()) {
            
            //if not found email
            
            response.put("status", false);            
            response.put("message", "Invalid token or Expired session, Try again latter or Login to account again");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
            
        }
        
        //if token have, get email and check admin
        
        //hash the adminEmail and check on System
        
        String hashAdminEmail = DataSecurityUtil.hash(adminAuthEmail);
        
        Optional<Admin> adminOptionalEmail = adminRepository.findByAdminEmailHash(hashAdminEmail);
        
        if (!adminOptionalEmail.isPresent()) {
            
            response.put("status", false);
            response.put("message", "Access denied, This admin is nolonger registered in to system");
            
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
            
        }
        
        //hash the adminEmail and check on System                
        
        //check the admin
        
        //get the data
        
        Map<String, Object> deleteCatData = (Map<String, Object>) catDeleteData;
        
        Long catId = Long.parseLong(deleteCatData.get("catId").toString().trim());
        
        System.out.println("CatId is: "+catId);
        
        //get the data
        
        //send data to service
        
        CategoryAuth categoryDeleteAuth = categoryService.deleteCategory(catId);
        
        //send data to service
        
        //validation
        
        switch (categoryDeleteAuth) {
            
            case SUCCESS:
                
                response.put("status", true);
                response.put("message", "1");
                
                return ResponseEntity.ok(response);
                
            case EMPTYFIELD:
                
                response.put("status", false);
                response.put("message", "Please select a category for delete");
                
                return ResponseEntity.status(HttpStatus.NO_CONTENT).body(response);
                
            case CATEGORYNOTFOUND:
                
                response.put("status", false);
                response.put("message", "Category can't find, Please try again later Or Contact support");
                
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);                                
                
            case VEHICLELINKEDTOCATEGORY:
                
                response.put("status", false);
                response.put("message", "This category can't be delete, Please remove the linked vehicle / vehicles first");

                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
                
            case UNEXPECTEDERROR:
                
                response.put("status", false);
                response.put("message", "An unexpected error occured, Please try again later Or Contact support");
                
                return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body(response);
                
            default:

                response.put("status", false);
                response.put("message", "Unexpected Server error occured, Please try again latter Or Contact Support");

                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
                
        }
        
        //validation                
        
    }
    
    //for deleteCategory
}
