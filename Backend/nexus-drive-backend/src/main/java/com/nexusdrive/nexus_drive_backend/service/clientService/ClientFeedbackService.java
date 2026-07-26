/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.service.clientService;

import com.nexusdrive.nexus_drive_backend.entity.CustomerFeedback;
import com.nexusdrive.nexus_drive_backend.enums.CategoryAuth;
import com.nexusdrive.nexus_drive_backend.enums.CustomerFeedbackAuth;
import com.nexusdrive.nexus_drive_backend.repository.CustomerFeedbackRepository;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

/**
 *
 * @author pneth
 */
@Service
public class ClientFeedbackService {

    @Autowired
    private CustomerFeedbackRepository customerFeedbackRepository;

    //for add new customer feedback
    
    public CustomerFeedbackAuth addNewCustomerFeedbackService(Object customerFeedbackData) {

        System.out.println("Customer feedback data add service call success");

        //get the data from object
        Map<String, Object> customerFeedbacks = (Map<String, Object>) customerFeedbackData;

        String customerName = customerFeedbacks.get("customerName").toString();

        String customerFeedbackText = customerFeedbacks.get("customerFeedback").toString();

        //get the data from object
        //validation
        if (customerName.isEmpty()) {

            return CustomerFeedbackAuth.EMPTYCUSTOMERNAME;

        }

        if (customerName.trim().length() < 3 || customerName.trim().length() > 45) {

            return CustomerFeedbackAuth.INVALIDNAMELENGTH;

        }

        if (customerFeedbackText.isEmpty()) {

            return CustomerFeedbackAuth.EMPTYCUSTOMERFEEDBACK;

        }

        if (customerFeedbackText.trim().length() < 6 || customerFeedbackText.trim().length() > 150) {

            return CustomerFeedbackAuth.INVALIDFEEDBACKLENGTH;

        }

        //check if the customer is aldeady submit the review
        Optional<CustomerFeedback> customerFeedBackOptional = customerFeedbackRepository.findByCustomerFeedbackNameIgnoreCase(customerName);

        try {

            if (customerFeedBackOptional.isPresent()) {

                //already have the feedback re update it
                CustomerFeedback existingFeedback = customerFeedBackOptional.get(); //get the feed back already in               
                
                existingFeedback.setCustomerFeedback(customerFeedbackText);

                customerFeedbackRepository.save(existingFeedback); //save the existing feedback

                return CustomerFeedbackAuth.SUCCESS;

                //already have the feedback re update it
            } else {

                //if new feedback
                CustomerFeedback customerFeedback = new CustomerFeedback();

                customerFeedback.setCustomerFeedbackName(customerName);

                customerFeedback.setCustomerFeedback(customerFeedbackText);

                customerFeedbackRepository.save(customerFeedback);

                return CustomerFeedbackAuth.SUCCESS;

                //if new feedback
            }

        } catch (Exception e) {
            
            System.out.println("Error while saving category: " + e.getMessage());

            return CustomerFeedbackAuth.UNEXPECTEDERROR;
            
        }

        //check if the customer is aldeady submit the review
        //validation
    }

    //for add new customer feedback
    
    //for load customer feedback
    
    public List<CustomerFeedback> loadAllCustomerFeedbackData(){
        
        System.out.println("load customer feedback data service call");
        
        try {
            
            List<CustomerFeedback> customerFeedbackList = customerFeedbackRepository.findAll(); //get all feedback
            
            System.out.println("all feedback data send success");
            
            return customerFeedbackList; //send all data
            
        } catch (Exception e) {
            
            System.out.println("Error on Loading categories in Category Service: " + e.getMessage());

            return null;
            
        }
        
    }
    
    //for load customer feedback
    
}
