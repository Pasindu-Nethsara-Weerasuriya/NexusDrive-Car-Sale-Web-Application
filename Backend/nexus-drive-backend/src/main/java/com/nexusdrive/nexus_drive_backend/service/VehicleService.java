/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.service;

import com.nexusdrive.nexus_drive_backend.dto.VehicleServiceDTO;
import com.nexusdrive.nexus_drive_backend.entity.Admin;
import com.nexusdrive.nexus_drive_backend.entity.VehicleCategory;
import com.nexusdrive.nexus_drive_backend.entity.Vehicle;
import com.nexusdrive.nexus_drive_backend.entity.VehicleAvailableStatus;
import com.nexusdrive.nexus_drive_backend.entity.VehicleImage;
import com.nexusdrive.nexus_drive_backend.enums.VehicleAvailabilityAuth;
import com.nexusdrive.nexus_drive_backend.repository.AdminRepository;
import com.nexusdrive.nexus_drive_backend.repository.AvailabilityRepository;
import com.nexusdrive.nexus_drive_backend.repository.CategoryRepository;
import com.nexusdrive.nexus_drive_backend.repository.VehicleImageRepository;
import com.nexusdrive.nexus_drive_backend.repository.VehicleRepository;
import java.io.File;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author pneth
 */
@Service
public class VehicleService {

    @Autowired
    private VehicleRepository vehicleRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private AvailabilityRepository availabilityRepository;

    @Autowired
    private VehicleImageRepository vehicleImageRepository;

    //for add new vehicle
    @Transactional(rollbackFor = Exception.class)
    public VehicleAvailabilityAuth addNewVehicleService(VehicleServiceDTO vehicleServiceDTO, String adminEmailHash) {

        System.out.println("Vehicle: addNew vehicle service call success");

        //validation
        if (vehicleServiceDTO == null) {

            return VehicleAvailabilityAuth.EMPTYDTO; //dto not found

        }

        if (vehicleServiceDTO.getVehicleName() == null || vehicleServiceDTO.getVehicleName().isEmpty()) {

            return VehicleAvailabilityAuth.EMPTYFIELDS;

        }

        if (vehicleServiceDTO.getVehicleBrand() == null || vehicleServiceDTO.getVehicleBrand().isEmpty()) {

            return VehicleAvailabilityAuth.EMPTYFIELDS;

        }

        if (vehicleServiceDTO.getModelName() == null || vehicleServiceDTO.getModelName().isEmpty()) {

            return VehicleAvailabilityAuth.EMPTYFIELDS;

        }

        if (vehicleServiceDTO.getCategory() == null || vehicleServiceDTO.getCategory().isEmpty()) {

            return VehicleAvailabilityAuth.EMPTYFIELDS;

        }

        if (vehicleServiceDTO.getManufactureYear() == null || vehicleServiceDTO.getManufactureYear() <= 0
                || vehicleServiceDTO.getCapacity() == null || vehicleServiceDTO.getCapacity() <= 0
                || vehicleServiceDTO.getPrice() == null || vehicleServiceDTO.getPrice().compareTo(BigDecimal.ZERO) <= 0
                || vehicleServiceDTO.getVehicleQuantity() == null || vehicleServiceDTO.getVehicleQuantity() <= 0) {

            return VehicleAvailabilityAuth.EMPTYFIELDS;

        }

        if (vehicleServiceDTO.getStatus() == null || vehicleServiceDTO.getStatus().isEmpty() || vehicleServiceDTO.getVehicleDesc() == null) {

            return VehicleAvailabilityAuth.EMPTYFIELDS;
        }

        if (vehicleServiceDTO.getVehicleImage() == null || vehicleServiceDTO.getVehicleImage().isEmpty()) {

            return VehicleAvailabilityAuth.EMPTYVEHICLEIMAGE;

        }

        if (adminEmailHash == null || adminEmailHash.isEmpty()) {

            return VehicleAvailabilityAuth.NOADMINFOUND;

        }

        //validation
        //get the category, admin and availability from the db
        Optional<VehicleCategory> categoryOptional = categoryRepository.findByCatNameIgnoreCase(vehicleServiceDTO.getCategory()); //get category from db

        if (!categoryOptional.isPresent()) {

            return VehicleAvailabilityAuth.CATEGORYNOTFOUND;

        }

        Optional<VehicleAvailableStatus> vAvailableStatusOptional = availabilityRepository.findByStatusName(vehicleServiceDTO.getStatus()); //get the status from db

        if (!vAvailableStatusOptional.isPresent()) {

            return VehicleAvailabilityAuth.VEHICLEAVAILABLESTATUSNOTFOUND;

        }

        Optional<Admin> adminOptional = adminRepository.findByAdminEmailHash(adminEmailHash); //get admin from db

        if (!adminOptional.isPresent()) {

            return VehicleAvailabilityAuth.NOADMINFOUND;

        }

        //get the category, admin and availability from the db
        //if all data set, add data to db        
        try {

            //set the data
            Vehicle vehicle = new Vehicle();

            vehicle.setVehicleName(vehicleServiceDTO.getVehicleName());
            vehicle.setVehicleBrand(vehicleServiceDTO.getVehicleBrand());
            vehicle.setVehicleModel(vehicleServiceDTO.getModelName());
            vehicle.setVehicleBuildYear(vehicleServiceDTO.getManufactureYear());
            vehicle.setVehicleEngineCapacity(vehicleServiceDTO.getCapacity());
            vehicle.setVehiclePrice(vehicleServiceDTO.getPrice());
            vehicle.setVehicleDesc(vehicleServiceDTO.getVehicleDesc());

            vehicle.setVehicleAvailableStatus(vAvailableStatusOptional.get()); //set the availability
            vehicle.setAdmin(adminOptional.get());
            vehicle.setVehicleCategory(categoryOptional.get());

            vehicle.setVehicleQuantity(vehicleServiceDTO.getVehicleQuantity());

            Vehicle savedNewVehicle = vehicleRepository.save(vehicle);//save data to db

            System.out.println("new Vehicle added to the database");

            var multipartFile = vehicleServiceDTO.getVehicleImage(); //get the vehicle image

            //create or search if the image dir is already exists
            String imageUploadDir = "uploads/images/vehicles/";

            File uploadFolder = new File(imageUploadDir);

            if (!uploadFolder.exists()) {

                //if folder not exists, create the new one automatically
                uploadFolder.mkdirs();

            }

            //create the unique file name to images
            String uniqueFileName = UUID.randomUUID().toString() + "_" + multipartFile.getOriginalFilename();
            Path targetPath = Paths.get(imageUploadDir, uniqueFileName);

            //create the unique file name to images
            //Pipe binary data streams straight to persistent local block storage volumes
            Files.write(targetPath, multipartFile.getBytes());
            System.out.println("Image file stream written to local storage volume: " + targetPath.toString());

            //create or search if the image dir is already exists
            //save the image to file
            VehicleImage vehicleImage = new VehicleImage();

            vehicleImage.setImagePath(uniqueFileName);

            vehicleImage.setVehicle(savedNewVehicle);

            vehicleImageRepository.save(vehicleImage);

            System.out.println("Vehicle image added to the db success");

            //save the image to file
            return VehicleAvailabilityAuth.SUCCESS;

            //set the data
        } catch (Exception e) {

            System.out.println("Error while saving new vehicle in to the database:" + e.getMessage());

            throw new RuntimeException("Core pipline failure: " + e.getMessage());

        }

        //if all data set, add data to db
    }

    //for add new vehicle
    //get vehicle list
    public List<Vehicle> loadAllVehicle() {

        System.out.println("loadAll vehicle service call");

        //get all vehicleData
        try {

            List<Vehicle> allVehicleData = vehicleRepository.findAll(); //get all vehicle data

            System.out.println("All vehicle data laoding success");

            return allVehicleData;

        } catch (Exception e) {

            System.out.println("Error on loading all vehicle data in Vehicle service" + e.getMessage());

            return null;
        }

        //get all vehicleData           
    }

    //get vehicle list
    //update vehicle
    @Transactional(rollbackFor = Exception.class)
    public VehicleAvailabilityAuth updateVehicleService(VehicleServiceDTO vehicleServiceDTO, String hashAdminEmail, long vehicleId) {

        System.out.println("vehicle update service call");

        System.out.println("vehicle service update request id is: " + vehicleId);

        //validation
        if (vehicleId == 0 || vehicleId < 0) {

            return VehicleAvailabilityAuth.VEHICLENOTFOUND;

        }

        if (vehicleServiceDTO == null) {

            return VehicleAvailabilityAuth.EMPTYDTO; //dto not found

        }

        if (vehicleServiceDTO.getVehicleName() == null || vehicleServiceDTO.getVehicleName().isEmpty()) {

            return VehicleAvailabilityAuth.EMPTYFIELDS;

        }

        if (vehicleServiceDTO.getVehicleBrand() == null || vehicleServiceDTO.getVehicleBrand().isEmpty()) {

            return VehicleAvailabilityAuth.EMPTYFIELDS;

        }

        if (vehicleServiceDTO.getModelName() == null || vehicleServiceDTO.getModelName().isEmpty()) {

            return VehicleAvailabilityAuth.EMPTYFIELDS;

        }

        if (vehicleServiceDTO.getCategory() == null || vehicleServiceDTO.getCategory().isEmpty()) {

            return VehicleAvailabilityAuth.EMPTYFIELDS;

        }

        if (vehicleServiceDTO.getManufactureYear() == null || vehicleServiceDTO.getManufactureYear() <= 0
                || vehicleServiceDTO.getCapacity() == null || vehicleServiceDTO.getCapacity() <= 0
                || vehicleServiceDTO.getPrice() == null || vehicleServiceDTO.getPrice().compareTo(BigDecimal.ZERO) <= 0
                || vehicleServiceDTO.getVehicleQuantity() == null || vehicleServiceDTO.getVehicleQuantity() <= 0) {

            return VehicleAvailabilityAuth.EMPTYFIELDS;

        }

        if (vehicleServiceDTO.getStatus() == null || vehicleServiceDTO.getStatus().isEmpty() || vehicleServiceDTO.getVehicleDesc() == null) {

            return VehicleAvailabilityAuth.EMPTYFIELDS;
        }

        if (vehicleServiceDTO.getVehicleImage() == null || vehicleServiceDTO.getVehicleImage().isEmpty()) {

            return VehicleAvailabilityAuth.EMPTYVEHICLEIMAGE;

        }

        if (hashAdminEmail == null || hashAdminEmail.isEmpty()) {

            return VehicleAvailabilityAuth.NOADMINFOUND;

        }

        //validation
        //get the category, admin and availability from the db
        Optional<VehicleCategory> categoryOptional = categoryRepository.findByCatNameIgnoreCase(vehicleServiceDTO.getCategory()); //get category from db

        if (!categoryOptional.isPresent()) {

            return VehicleAvailabilityAuth.CATEGORYNOTFOUND;

        }

        Optional<VehicleAvailableStatus> vAvailableStatusOptional = availabilityRepository.findByStatusName(vehicleServiceDTO.getStatus()); //get the status from db

        if (!vAvailableStatusOptional.isPresent()) {

            return VehicleAvailabilityAuth.VEHICLEAVAILABLESTATUSNOTFOUND;

        }

        Optional<Admin> adminOptional = adminRepository.findByAdminEmailHash(hashAdminEmail); //get admin from db

        if (!adminOptional.isPresent()) {

            return VehicleAvailabilityAuth.NOADMINFOUND;

        }

        //get the category, admin and availability from the db
        //check if the vehicle is already exists
        Optional<Vehicle> vehicleOptional = vehicleRepository.findById(vehicleId); //check if the vehicle is registered in db

        if (!vehicleOptional.isPresent()) {

            return VehicleAvailabilityAuth.VEHICLENOTFOUND;

        }

        Vehicle existingVehicle = vehicleOptional.get(); //get the registered vehicle

        //check if the vehicle is already exists
        //if all set update to the db
        
        try {

            existingVehicle.setVehicleName(vehicleServiceDTO.getVehicleName());
            existingVehicle.setVehicleBrand(vehicleServiceDTO.getVehicleBrand());
            existingVehicle.setVehicleModel(vehicleServiceDTO.getModelName());
            existingVehicle.setVehicleBuildYear(vehicleServiceDTO.getManufactureYear());
            existingVehicle.setVehicleEngineCapacity(vehicleServiceDTO.getCapacity());
            existingVehicle.setVehiclePrice(vehicleServiceDTO.getPrice());
            existingVehicle.setVehicleDesc(vehicleServiceDTO.getVehicleDesc());
            existingVehicle.setVehicleQuantity(vehicleServiceDTO.getVehicleQuantity());
            existingVehicle.setVehicleAvailableStatus(vAvailableStatusOptional.get());
            existingVehicle.setAdmin(adminOptional.get());
            existingVehicle.setVehicleCategory(categoryOptional.get());

            vehicleRepository.save(existingVehicle); //save data to vehicle db

            var multiPartFile = vehicleServiceDTO.getVehicleImage(); //get the vehicle image

            if (multiPartFile != null && !multiPartFile.isEmpty()) {

                //if image has and not empty
                String imageUploadDir = "uploads/images/vehicles/";

                List<VehicleImage> existingVImage = vehicleImageRepository.findByVehicleId(vehicleId);

                if (existingVImage != null && !existingVImage.isEmpty()) {

                    //image found on path
                    for (VehicleImage oldVImage : existingVImage) {

                        try {

                            Path oldIFilePath = Paths.get(imageUploadDir, oldVImage.getImagePath()); //get the old vImagePath

                            File oldFile = oldIFilePath.toFile();

                            if (oldFile.exists() && oldFile.isFile()) {

                                //if old file found
                                if (oldFile.delete()) {

                                    //if the file path is already delete
                                    System.out.println("Stale block file purgef completely: " + oldIFilePath.toString());

                                }

                                vehicleImageRepository.delete(oldVImage); //delete the old image

                            }

                        } catch (Exception e) {

                            System.out.println("Non breaking system warning cleaning out file streams: " + e.getMessage());

                        }

                    }

                }

                //create the unique file name to images
                String uniqueFileName = UUID.randomUUID().toString() + "_" + multiPartFile.getOriginalFilename();
                Path targetPath = Paths.get(imageUploadDir, uniqueFileName);

                //create the unique file name to images
                //Pipe binary data streams straight to persistent local block storage volumes
                Files.write(targetPath, multiPartFile.getBytes());
                System.out.println("Image file stream written to local storage volume: " + targetPath.toString());

                //create or search if the image dir is already exists
                //save the image to file
                VehicleImage vehicleImage = new VehicleImage();

                vehicleImage.setImagePath(uniqueFileName);

                vehicleImage.setVehicle(existingVehicle);

                vehicleImageRepository.save(vehicleImage);

                System.out.println("new vehicle image added to the db success");

                //save the image to file                

            }
            
            return VehicleAvailabilityAuth.SUCCESS;

        } catch (Exception e) {

            System.out.println("Error while saving new vehicle in to the database:" + e.getMessage());

            throw new RuntimeException("Core pipline failure: " + e.getMessage());

        }

        //if all set update to the db

    }

    //update vehicle
    
    //vehicle delete
    
    @Transactional(rollbackFor = Exception.class)
    public VehicleAvailabilityAuth deleteVehicleService(long vehicleId){
        
        System.out.println("vehicle delete request service id is: "+vehicleId);
        
        //validation
        
        if (vehicleId == 0 || vehicleId < 0) {

            return VehicleAvailabilityAuth.VEHICLENOTFOUND;

        }
        
        //validation
        
        //if data ok, find the vehicle is already exists in db
        
        Optional<Vehicle> vehicleOptional = vehicleRepository.findById(vehicleId); //find by id
        
        if (!vehicleOptional.isPresent()) {
            
            //if vehicle not found
            
            return VehicleAvailabilityAuth.VEHICLENOTFOUND;
            
        }
        
        //if data ok, find the vehicle is already exists in db
        
        //if vehicle exists
        
        Vehicle deletedVehicle = vehicleOptional.get(); //get the vehicle for delete
        
        String imageUploadDir = "uploads/images/vehicles/"; //get the image upload path
        
        try {
            
            List<VehicleImage> linkedVImage = vehicleImageRepository.findByVehicleId(vehicleId); //get the vehicle image by id
            
            if (linkedVImage != null && !linkedVImage.isEmpty()) {
                
                //if image have
                
                for(VehicleImage vehicleImage : linkedVImage){
                    
                    try {
                        
                        Path fileStoragePath = Paths.get(imageUploadDir, vehicleImage.getImagePath()); //path to the image
                        
                        File targetFile = fileStoragePath.toFile();
                        
                        //if image stay drop that image binary block structure
                        
                        if (targetFile.exists() && targetFile.isFile()) {
                            
                            if (targetFile.delete()) {
                                
                                //if already delete
                                
                                System.out.println("Stale asset file purged from local storage: " + fileStoragePath.toString());
                                
                            }
                            
                        }
                        
                        //clear image path from db
                        
                        vehicleImageRepository.delete(vehicleImage);
                        
                        System.out.println("Vehicle image delete from db");
                        
                        //clear image path from db
                        
                    } catch (Exception e) {
                        
                        System.out.println("Non breaking asset cleanup warning: " + e.getMessage());
                        
                    }
                    
                }
                
            }
            
            //if image is delete success, remove the vehicle from db
            
            vehicleRepository.delete(deletedVehicle);
            
            System.out.println("vehicle delte from db successfully");
            
            return VehicleAvailabilityAuth.SUCCESS;
            
            //if image is delete success, remove the vehicle from db
            
        } catch (Exception e) {
            
            System.out.println("Error while deleting vehicle from database:" + e.getMessage());

            throw new RuntimeException("Core pipline failure: " + e.getMessage());
            
        }                
        
    }
    
    //vehicle delete
}
