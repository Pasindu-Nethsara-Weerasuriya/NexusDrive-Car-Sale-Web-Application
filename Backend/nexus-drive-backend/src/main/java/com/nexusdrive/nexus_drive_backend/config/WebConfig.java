/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.config;

import java.nio.file.Path;
import java.nio.file.Paths;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 *
 * @author pneth
 */

@Configuration
public class WebConfig implements WebMvcConfigurer{

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        
        Path uploadDir = Paths.get("uploads/images/vehicles/");
        String uploadPath = uploadDir.toFile().getAbsolutePath(); //get the absolute path of image
        
        registry.addResourceHandler("/uploads/images/vehicles/**").addResourceLocations("file:"+uploadPath+"/");
        
        System.out.println("Spring Boot serving vehicle assets from absolute disk path location: " + uploadPath);
        
    }        
    
}
