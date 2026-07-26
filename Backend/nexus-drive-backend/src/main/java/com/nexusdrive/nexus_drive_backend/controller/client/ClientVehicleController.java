/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.controller.client;

import com.nexusdrive.nexus_drive_backend.entity.Vehicle;
import com.nexusdrive.nexus_drive_backend.entity.VehicleImage;
import com.nexusdrive.nexus_drive_backend.repository.VehicleImageRepository;
import com.nexusdrive.nexus_drive_backend.service.clientService.ClientVehicleService;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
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
public class ClientVehicleController {        

    @Autowired
    private VehicleImageRepository vehicleImageRepository;
    
    @Autowired
    private ClientVehicleService clientVehicleService;
    
    //load all VehicleData
    @PostMapping("/loadAllClientVehiclesData")
    public ResponseEntity<Map<String, Object>> loadAllClientVehicleData() {

        System.out.println("load all client vehicle controller call");

        //for response
        Map<String, Object> response = new HashMap<>();

        response.put("status", false);

        //for response
        
        try {

            List<Vehicle> loadAllVehicle = clientVehicleService.loadAllCleintVehicle();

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
    
}
