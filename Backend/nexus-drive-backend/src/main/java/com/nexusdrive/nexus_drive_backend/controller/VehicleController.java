/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.controller;

import com.nexusdrive.nexus_drive_backend.data_security_util.DataSecurityUtil;
import com.nexusdrive.nexus_drive_backend.dto.VehicleServiceDTO;
import com.nexusdrive.nexus_drive_backend.entity.Admin;
import com.nexusdrive.nexus_drive_backend.entity.Vehicle;
import com.nexusdrive.nexus_drive_backend.entity.VehicleImage;
import com.nexusdrive.nexus_drive_backend.enums.VehicleAvailabilityAuth;
import static com.nexusdrive.nexus_drive_backend.enums.VehicleAvailabilityAuth.CATEGORYNOTFOUND;
import static com.nexusdrive.nexus_drive_backend.enums.VehicleAvailabilityAuth.EMPTYDTO;
import static com.nexusdrive.nexus_drive_backend.enums.VehicleAvailabilityAuth.EMPTYFIELDS;
import static com.nexusdrive.nexus_drive_backend.enums.VehicleAvailabilityAuth.EMPTYVEHICLEIMAGE;
import static com.nexusdrive.nexus_drive_backend.enums.VehicleAvailabilityAuth.NOADMINFOUND;
import static com.nexusdrive.nexus_drive_backend.enums.VehicleAvailabilityAuth.SUCCESS;
import static com.nexusdrive.nexus_drive_backend.enums.VehicleAvailabilityAuth.VEHICLEAVAILABLESTATUSNOTFOUND;
import com.nexusdrive.nexus_drive_backend.repository.AdminRepository;
import com.nexusdrive.nexus_drive_backend.repository.VehicleImageRepository;
import com.nexusdrive.nexus_drive_backend.service.VehicleService;
import com.nexusdrive.nexus_drive_backend.util.JWTToken;
import java.math.BigDecimal;
import java.util.ArrayList;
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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

/**
 *
 * @author pneth
 */
@RestController
@RequestMapping("/api")
public class VehicleController {

    @Autowired
    private JWTToken jWTToken;

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private VehicleService vehicleService;

    @Autowired
    private VehicleImageRepository vehicleImageRepository;

    //add new vehicle
    @PostMapping("/addNewVehicle")
    public ResponseEntity<Map<String, Object>> addNewVehicle(@RequestParam("vehicleName") String vehicleName, @RequestParam("brand") String vBrand, @RequestParam("modelName") String vModelName, @RequestParam("category") String vCategory, @RequestParam("manufactureYear") Integer vManufactureYear, @RequestParam("capacity") Integer vCapacity, @RequestParam("price") BigDecimal vPrice,
            @RequestParam("vehicleQuantity") Integer vQuantity, @RequestParam("status") String vStatus, @RequestParam("vehicleDesc") String vDesc,
            @RequestParam(value = "vehicleImage", required = false) MultipartFile vehicleImage, @CookieValue(name = "auth_token", required = false) String adminAuthToken) {

        System.out.println("add new vehicle controller call");

        //for response
        Map<String, Object> response = new HashMap<>();

        response.put("status", false);

        //for response
        //check if the admin is login or token is correct
        if (adminAuthToken == null || adminAuthToken.isEmpty()) {

            //if empty or null
            response.put("status", false);
            response.put("message", "Unauthorized access. No Admin token found");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);// 401

        }

        String adminEmail = jWTToken.extractEmail(adminAuthToken); //extract the email from admin authToekn

        if (adminEmail == null || adminEmail.isEmpty()) {

            //if admin email not have or its empty
            response.put("status", false);
            response.put("message", "Invalid or Expired session, Try again later or Login to account again");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);

        }

        //check if the admin is login or token is correct
        //check if the admin is registered admin
        String hashAdminEmail = DataSecurityUtil.hash(adminEmail); //hash the email

        Optional<Admin> isAdminPresent = adminRepository.findByAdminEmailHash(hashAdminEmail); //find admin from db

        if (!isAdminPresent.isPresent()) {

            //if admin not registered
            response.put("status", false);
            response.put("message", "Access denied, This admin is nolonger registered in to system");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);

        }

        //check if the admin is registered admin
        //get the data and send data to service side        
        //append data to vehicle dto
        VehicleServiceDTO vehicleServiceDTO = VehicleServiceDTO.builder().vehicleName(vehicleName).vehicleBrand(vBrand)
                .modelName(vModelName).category(vCategory).manufactureYear(vManufactureYear).capacity(vCapacity)
                .price(vPrice).vehicleQuantity(vQuantity).status(vStatus).vehicleDesc(vDesc).vehicleImage(vehicleImage).build();

        //append data to vehicle dto
        //send data to service side
        VehicleAvailabilityAuth addNewVehicleAuth = vehicleService.addNewVehicleService(vehicleServiceDTO, hashAdminEmail);

        System.out.println("send data to addnew vehicle is success");

        //send data to service side
        //check the response and returns from the vehicleAuth
        switch (addNewVehicleAuth) {

            case SUCCESS:

                response.put("message", "1");
                response.put("status", true);

                return ResponseEntity.ok(response);

            case EMPTYDTO:

                response.put("message", "Data transfer object not found, Please try again later Or Contact Support for more details");

                response.put("status", false);

                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);

            case EMPTYFIELDS:

                response.put("message", "Please Insert the vehicle details correctly");

                response.put("status", false);

                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);

            case EMPTYVEHICLEIMAGE:

                response.put("message", "Please select the vehicle image before save");

                response.put("status", false);

                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);

            case NOADMINFOUND:

                response.put("message", "Admin not found, Please login again or Contact support");

                response.put("status", false);

                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);

            case CATEGORYNOTFOUND:

                response.put("message", "Category you selected is not found, Please try again later Or Contact Support");

                response.put("status", false);

                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);

            case VEHICLEAVAILABLESTATUSNOTFOUND:

                response.put("message", "Availability status you selected is not found, Please try again later Or Contact Support");

                response.put("status", false);

                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);

            default:
                response.put("status", false);
                response.put("message", "Unexpected Server error occured, Please try again later Or Contact Support");

                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);

        }

        //check the response and returns from the vehicleAuth
        //get the data and send data to service side
    }

    //add new vehicle
    //load all VehicleData
    @PostMapping("/loadAllVehiclesData")
    public ResponseEntity<Map<String, Object>> loadAllVehicleData(@CookieValue(name = "auth_token", required = false) String adminAuthToken) {

        System.out.println("load all vehicle controller call");

        //for response
        Map<String, Object> response = new HashMap<>();

        response.put("status", false);

        //for response
        //check admin
        if (adminAuthToken == null && adminAuthToken.isEmpty()) {

            response.put("status", false);
            response.put("message", "Unauthorized access. No admin token found");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);

        }

        String adminEmail = jWTToken.extractEmail(adminAuthToken); //extract email from auth token

        if (adminEmail == null && adminEmail.isEmpty()) {

            response.put("status", false);
            response.put("message", "Invalid token or Expired session, Try again later or Login to account again");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);

        }

        String hashAdminEmail = DataSecurityUtil.hash(adminEmail); //get the hash email

        Optional<Admin> adminIsRegistered = adminRepository.findByAdminEmailHash(hashAdminEmail); //check if the admin is registered

        if (!adminIsRegistered.isPresent()) {

            //if admin not registered
            response.put("status", false);
            response.put("message", "Access denied, This admin is nolonger registered in to system");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);

        }

        //check admin
        //if admin registered, send data and get the response
        try {

            List<Vehicle> loadAllVehicle = vehicleService.loadAllVehicle();

            List<Map<String, Object>> allVehicleList = new ArrayList<>();

            System.out.println("call load all vehicle data from controller");

            if (loadAllVehicle != null) {

                for (Vehicle vehicle : loadAllVehicle) {

                    Map<String, Object> vehicleData = new HashMap<>();

                    vehicleData.put("id", vehicle.getId());
                    vehicleData.put("vehicleName", vehicle.getVehicleName());
                    vehicleData.put("brand", vehicle.getVehicleBrand());
                    vehicleData.put("modelName", vehicle.getVehicleModel());
                    vehicleData.put("manufactureYear", String.valueOf(vehicle.getVehicleBuildYear()));
                    vehicleData.put("price", String.valueOf(vehicle.getVehiclePrice()));
                    vehicleData.put("vehicleQuantity", String.valueOf(vehicle.getVehicleQuantity()));
                    vehicleData.put("capacity", String.valueOf(vehicle.getVehicleEngineCapacity()));
                    vehicleData.put("status", vehicle.getVehicleAvailableStatus().getStatusName());
                    vehicleData.put("category", vehicle.getVehicleCategory().getCatName());
                    vehicleData.put("vehicalDesc", vehicle.getVehicleDesc());

                    //get the vehicle image
                    List<VehicleImage> vehicleImages = vehicleImageRepository.findByVehicleId(vehicle.getId());

                    List<String> vImageFileList = new ArrayList<>();

                    for (VehicleImage vehicleImage : vehicleImages) {

                        vImageFileList.add(vehicleImage.getImagePath()); //get the vehicle image path from vehicleimage db

                    }

                    //get the vehicle image
                    vehicleData.put("imagePath", vImageFileList);
                    allVehicleList.add(vehicleData); //set vehicle data to the list

                }

                System.out.println("all data set to map in vehicle for");

                //get the vehicle data from service side
                response.put("status", true);
                response.put("message", "1");
                response.put("vehicleData", allVehicleList);

                return ResponseEntity.ok(response);

            }else{
                
                //all data is null
                
                response.put("status", false);
                response.put("message", "Faild to retrice vehicle data, Please try again later Or Contact Support");
                
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
                
            }

            //get the vehicle data from service side
        } catch (Exception e) {

            response.put("status", false);
            response.put("message", "Unexpected Server error occured, Please try again latter Or Contact Support");

            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);

        }

        //if admin registered, send data and get the response        
    }

    //load all VehicleData
    
    //update vehicle data
    
    @PostMapping("/updateVehicle")
    public ResponseEntity<Map<String, Object>> updateVehicleController(@RequestParam("vehicleId") String vehicleID,@RequestParam("vehicleName") String vehicleName, @RequestParam("brand") String vBrand, @RequestParam("modelName") String vModelName, @RequestParam("category") String vCategory, @RequestParam("manufactureYear") Integer vManufactureYear, @RequestParam("capacity") Integer vCapacity, @RequestParam("price") BigDecimal vPrice,
            @RequestParam("vehicleQuantity") Integer vQuantity, @RequestParam("status") String vStatus, @RequestParam("vehicleDesc") String vDesc,
            @RequestParam(value = "vehicleImage", required = false) MultipartFile vehicleImage, @CookieValue(name = "auth_token", required = false) String adminAuthToken){
        
        System.out.println("update vehicle controller call");
        
        //for response
        
        Map<String, Object> response = new HashMap<>();
        
        response.put("status", false);
        
        //for response
        
        System.out.println("update requests vehicle id is: "+vehicleID);
        
        //validation
        
        if (adminAuthToken == null || adminAuthToken.isEmpty()) {
            
            //if empty or null
            response.put("status", false);
            response.put("message", "Unauthorized access. No Admin token found");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);// 401
            
        }
        
        String adminEmail = jWTToken.extractEmail(adminAuthToken); //extract email from token
        
        if (adminEmail == null || adminEmail.isEmpty()) {
            
            //if admin email not have or its empty
            response.put("status", false);
            response.put("message", "Invalid or Expired session, Try again later or Login to account again");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
            
        }
        
        String hashAdminEmail = DataSecurityUtil.hash(adminEmail);
        
        Optional<Admin> isAdminOptional = adminRepository.findByAdminEmailHash(hashAdminEmail);
        
        if (!isAdminOptional.isPresent()) {
            
            //if admin not regostered
            response.put("status", false);
            response.put("message", "Access denied, This admin is nolonger registered in to system");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
            
        }
        
        //validation
        
        //put data to dto
        
        VehicleServiceDTO  vehicleServiceDTO = VehicleServiceDTO.builder().vehicleName(vehicleName).vehicleBrand(vBrand).modelName(vModelName).manufactureYear(vManufactureYear)
                .capacity(vCapacity).price(vPrice).vehicleDesc(vDesc).vehicleQuantity(vQuantity).status(vStatus).category(vCategory).vehicleImage(vehicleImage).build();
        
        //put data to dto
        
        //send data to service side
        
        VehicleAvailabilityAuth updateVehicleAuth = vehicleService.updateVehicleService(vehicleServiceDTO, hashAdminEmail, Long.parseLong(vehicleID));
        
        //send data to service side
        
        //check the response and returns from the vehicleAuth
        switch (updateVehicleAuth) {

            case SUCCESS:

                response.put("message", "1");
                response.put("status", true);

                return ResponseEntity.ok(response);

            case EMPTYDTO:

                response.put("message", "Data transfer object not found, Please try again later Or Contact Support for more details");

                response.put("status", false);

                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);

            case EMPTYFIELDS:

                response.put("message", "Please Insert the vehicle details correctly");

                response.put("status", false);

                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);

            case EMPTYVEHICLEIMAGE:

                response.put("message", "Please select the vehicle image before save");

                response.put("status", false);

                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);

            case NOADMINFOUND:

                response.put("message", "Admin not found, Please login again or Contact support");

                response.put("status", false);

                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);

            case CATEGORYNOTFOUND:

                response.put("message", "Category you selected is not found, Please try again later Or Contact Support");

                response.put("status", false);

                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);

            case VEHICLEAVAILABLESTATUSNOTFOUND:

                response.put("message", "Availability status you selected is not found, Please try again later Or Contact Support");

                response.put("status", false);

                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);

            default:
                response.put("status", false);
                response.put("message", "Unexpected Server error occured, Please try again later Or Contact Support");

                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);

        }

        //check the response and returns from the vehicleAuth
        
    }
    
    //update vehicle data
    
    //delete vehicle data
    
    @PostMapping("/deleteVehicle")
    public ResponseEntity<Map<String, Object>> deleteVehicleData(@RequestBody Object vDeleteData, @CookieValue(name = "auth_token", required = false) String adminAuthToken){
        
        System.out.println("delete vehicle data controller called");
        
        //for response
        
        Map<String, Object> response = new HashMap<>();
        
        response.put("status", false);
        
        //for response                
        
        //admin check
        
        if (adminAuthToken == null || adminAuthToken.isEmpty()) {
            
            //if not token or empty
            response.put("status", false);
            response.put("message", "Unauthorized access. No Admin token found");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response); //401
            
        }
        
        String adminEmail = jWTToken.extractEmail(adminAuthToken); //extract email from auth
        
        if (adminEmail == null || adminEmail.isEmpty()) {
            
            //if email null or is empty
            response.put("status", false);
            response.put("message", "Invalid or Expired session, Try again later or Login to account again");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
            
        }
        
        String adminHash = DataSecurityUtil.hash(adminEmail); //hash the admin email
        
        Optional<Admin> adminOptional = adminRepository.findByAdminEmailHash(adminHash);
        
        if (!adminOptional.isPresent()) {
            
            //if admin not regostered
            response.put("status", false);
            response.put("message", "Access denied, This admin is nolonger registered in to system");

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
            
        }
        
        //admin check
        
        //get the data from object
        
        Map<String, Object> deleteVData = (Map<String, Object>) vDeleteData;
        
        String vehicleId = deleteVData.get("id").toString().trim();
        
        System.out.println("deleteRequestVehicleId: "+vehicleId);
        
        //get the data from object
        
        //send data to service side
        
        VehicleAvailabilityAuth deleteVehicleAuth = vehicleService.deleteVehicleService(Long.parseLong(vehicleId));
        
        //send data to service side
        
        //check the response and returns from the vehicleAuth
        switch (deleteVehicleAuth) {

            case SUCCESS:

                response.put("message", "1");
                response.put("status", true);

                return ResponseEntity.ok(response);            

            case VEHICLENOTFOUND:

                response.put("message", "Please select the vehicle to delete");

                response.put("status", false);

                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);

            case EMPTYVEHICLEIMAGE:

                response.put("message", "Vehicle image can't found for delete");

                response.put("status", false);

                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);

            default:
                
                response.put("status", false);
                response.put("message", "Unexpected Server error occured, Please try again later Or Contact Support");

                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);

        }

        //check the response and returns from the vehicleAuth
        
    }
    
    //delete vehicle data
}
