package com.nexusdrive.nexus_drive_backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling //check the database for every 30 sec
public class NexusDriveBackendApplication {

    public static void main(String[] args) {
        
        SpringApplication.run(NexusDriveBackendApplication.class, args);
        
    }

}
