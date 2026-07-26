/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.controller.client;

import com.nexusdrive.nexus_drive_backend.entity.CustomerFeedback;
import com.nexusdrive.nexus_drive_backend.enums.CustomerFeedbackAuth;
import static com.nexusdrive.nexus_drive_backend.enums.CustomerFeedbackAuth.EMPTYCUSTOMERFEEDBACK;
import static com.nexusdrive.nexus_drive_backend.enums.CustomerFeedbackAuth.EMPTYCUSTOMERNAME;
import static com.nexusdrive.nexus_drive_backend.enums.CustomerFeedbackAuth.INVALIDFEEDBACKLENGTH;
import static com.nexusdrive.nexus_drive_backend.enums.CustomerFeedbackAuth.INVALIDNAMELENGTH;
import static com.nexusdrive.nexus_drive_backend.enums.CustomerFeedbackAuth.SUCCESS;
import static com.nexusdrive.nexus_drive_backend.enums.CustomerFeedbackAuth.UNEXPECTEDERROR;
import com.nexusdrive.nexus_drive_backend.service.clientService.ClientFeedbackService;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author pneth
 */
@RestController
@RequestMapping("/api/client")
public class ClientFeedbackController {

    @Autowired
    private ClientFeedbackService clientFeedbackService;

    //for add customer feedback
    
    @PostMapping("/addCustomerFeedback")
    public ResponseEntity<Map<String, Object>> addNewCustomerFeedback(@RequestBody Object customerFeedback) {

        System.out.println("add new customer feed constoller call success");

        //for response
        Map<String, Object> response = new HashMap<>();

        response.put("status", false);

        //for response
        try {

            //send data to service side
            CustomerFeedbackAuth addNewFeedbackAuth = clientFeedbackService.addNewCustomerFeedbackService(customerFeedback);

            //send data to service side        
            switch (addNewFeedbackAuth) {

                case SUCCESS:

                    response.put("status", true);
                    response.put("message", "1");

                    return ResponseEntity.ok().body(response);

                case EMPTYCUSTOMERNAME:

                    response.put("status", false);
                    response.put("message", "Please enter youre name");

                    return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);

                case INVALIDNAMELENGTH:

                    response.put("status", false);
                    response.put("message", "Your name must be between 3 - 45 characters only");

                    return ResponseEntity.status(HttpStatus.LENGTH_REQUIRED).body(response);

                case EMPTYCUSTOMERFEEDBACK:

                    response.put("status", false);
                    response.put("message", "Please enter youre feedback");

                    return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);

                case INVALIDFEEDBACKLENGTH:

                    response.put("status", false);
                    response.put("message", "Your feedback must be between 6 - 60 characters only");

                    return ResponseEntity.status(HttpStatus.LENGTH_REQUIRED).body(response);

                case UNEXPECTEDERROR:

                    response.put("status", false);
                    response.put("message", "Unexpected server error occured, Please try again later");

                    return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);

                default:

                    response.put("status", false);
                    response.put("message", "Unexpected Server error occured, Please try again later Or Contact Support");

                    return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);

            }

            //send to service side
        } catch (Exception e) {
            
            response.put("status", false);
            response.put("message", "An unexpected server error occured, Please try again later Or Contact Support");
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
                        
        }

    }

    //for add customer feedback
    
    //for load customer feedback
    
    @PostMapping("/loadAllCustomerFeedback")
    public ResponseEntity<Map<String, Object>> loadAllCustomerFeedbackData(){
        
        System.out.println("load all customer feedback data controller call");
        
        //for response
        
        Map<String, Object> response = new HashMap<>();
        
        response.put("status", false);
        
        //for response
        
        try {
            
            //call the service
            
            List<CustomerFeedback> customerFeedbackList = clientFeedbackService.loadAllCustomerFeedbackData();
            
            //call the service
            
            if (customerFeedbackList != null) {
                
                //if feedback data come not null
                
                response.put("status", true);
                response.put("message", "1");
                
                response.put("customerFeedbackDataList", customerFeedbackList);
                
                return ResponseEntity.ok().body(response);
                
            }else{
                
                //if null
                
                response.put("status", false);
                response.put("message", "Failed to load customer feedback data");
                
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
                
            }
            
        } catch (Exception e) {
            
            response.put("status", false);
            response.put("message", "An unexpected server error occured, Please try again later Or Contact Support");
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);            
            
        }
        
    }
    
    //for load customer feedback
    
}
