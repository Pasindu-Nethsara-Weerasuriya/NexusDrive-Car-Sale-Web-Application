/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.util;

import io.github.cdimascio.dotenv.Dotenv;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import java.util.Date;
import javax.crypto.SecretKey;
import org.springframework.stereotype.Component;

/**
 *
 * @author pneth
 */

@Component
public class JWTToken {    
    
    //for token exp time
    
    private static final long EXPIRATION_TIME = 86400000; //24h
    
    //for token exp time
    
    //load the .env while run the app
    
    private final Dotenv dotenv = Dotenv.configure().ignoreIfMalformed().ignoreIfMissing().load();
    
    //load the .env while run the app
    
    //get the signKey(return as object)
    
    private SecretKey getSigningKey(){
        
        String JWTSecret = dotenv.get("JWT_SECRET"); //get the .env from system
        
        if (JWTSecret == null || JWTSecret.trim().isEmpty()) {
            
            //is key not found or empty
            
            throw new IllegalStateException("JWT_SECRET environment not found: JWT Token");
            
        }
        
        //if key have return the key
        
        return Keys.hmacShaKeyFor(JWTSecret.getBytes());
        
    }
    
    //get the signKey
    
    //generate the jwt token method
    
    public String generateJWTToken(String email) {
        
        System.out.println("jwt generate call");
        
        return Jwts.builder().subject(email).issuedAt(new Date(System.currentTimeMillis())).expiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
                .signWith(getSigningKey(), Jwts.SIG.HS256).compact();
    }
    
    //generate the jwt token method
    
    //extracttheEmailFrom the jwtToken
    
    public String extractEmail(String token){
        
        try {
            
            Claims claims = Jwts.parser().verifyWith(getSigningKey()).build().parseSignedClaims(token).getPayload();
            
            //check if the token is expired
            
            if (claims.getExpiration().before(new Date())) {
                
                System.out.println("JWT token is expired");
                return null;
                
            }
            
            //check if the token is expired
            
            //if not return the email
            
            return claims.getSubject();
            
            //if not return the email
            
        } catch (Exception e) {
            
            System.out.println("JWT token validation failed: "+e.getMessage());
            
            return null; //if the token is false or not the original token gave null
            
        }
        
    }
    
    //extracttheEmailFrom the jwtToken
    
}
