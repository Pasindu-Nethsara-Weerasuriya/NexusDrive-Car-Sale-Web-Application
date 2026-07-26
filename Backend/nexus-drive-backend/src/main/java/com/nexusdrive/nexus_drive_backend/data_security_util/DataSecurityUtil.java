/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.data_security_util;

import io.github.cdimascio.dotenv.Dotenv;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.Base64;
import javax.crypto.Cipher;
import javax.crypto.spec.IvParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

/**
 *
 * @author pneth
 */
public class DataSecurityUtil {
    
    private static final Dotenv dotenv = Dotenv.configure().ignoreIfMalformed().ignoreIfMissing().load(); //for load env
    
    //for bcryptPassword
    
    private static final BCryptPasswordEncoder bcryptPassword = new BCryptPasswordEncoder(); //get the static encoder method
    
    public static String hashPassword(String plainPassword) {
        
        try {
            
            return bcryptPassword.encode(plainPassword); //gave the plain passowrd and get the hash
                    
        } catch (Exception e) {
            
            throw new RuntimeException("BCrypt Hashing error: "+e.getMessage());
            
        }
        
    }
    
    //for verify bcrypt pw
    
    public static boolean verifyBCPassword(String plainpassword, String hashPassword) {
        
        try {                       
            
            return bcryptPassword.matches(plainpassword, hashPassword); //check if our password and the db store password are matches
            
            
        } catch (Exception e) {
            
            throw new RuntimeException("BCrypt verification error: "+e.getMessage());
            
        }
        
    }
    
    //for verify bcrypt pw
    
    //for bcryptPassword
    
    //for hashing
    public static String hash(String value) {

        try {

            MessageDigest digest = MessageDigest.getInstance("SHA-256"); //gave the algorith use SHA-256

            byte[] hash = digest.digest(value.getBytes(StandardCharsets.UTF_8)); //convert text to byte and hash

            return Base64.getEncoder().encodeToString(hash); //return hash as Base64 String

        } catch (Exception e) {

            throw new RuntimeException("Hash Error: " + e.getMessage());

        }

    }

    //for hashing
    //use AES(Advanced Encryption Standard for secure the data) with CBC
    //secretKey
    private static final String SECRET_KEY = dotenv.get("AES_SECRET_KEY") ; //this is 16 characters secret key

    //secretKey
    // encryption
    public static String encrypt(String value) {

        try {

            //generate the random iv for every encryption
            byte[] iv = new byte[16]; //iv mean initialization vector

            new SecureRandom().nextBytes(iv);

            IvParameterSpec ivParameterSpec = new IvParameterSpec(iv);

            //generate the random iv for every encryption
            //create the secret key
            SecretKeySpec secretKeySpec = new SecretKeySpec(SECRET_KEY.getBytes(), "AES");

            //create the secret key
            //initialize the cipher
            //this line is like => “Give me an AES cipher that uses CBC mode with PKCS5 padding.”
            Cipher cipher = Cipher.getInstance("AES/CBC/PKCS5Padding"); //-> AES/CBC/PKCS5Padding >> AES(Actual encryption engine)-> Algorithm, CBC-> mode of operation(Cipher Block Chaining), PKSC5Padding>> padding schema
            cipher.init(Cipher.ENCRYPT_MODE, secretKeySpec, ivParameterSpec); // insert the key and start the machine to encrypt data

            //feed data to get the get encrypted output
            byte[] encrypted = cipher.doFinal(value.getBytes(StandardCharsets.UTF_8));

            byte[] combined = new byte[iv.length + encrypted.length]; //create a byte array for hold iv and encrypted data length
            System.arraycopy(iv, 0, combined, 0, iv.length); //copy the iv Values first
            System.arraycopy(encrypted, 0, combined, iv.length, encrypted.length); //put the encrypted after the iv

            //encode to base64 for database storage
            return Base64.getEncoder().encodeToString(combined); // binary data -> Base64

        } catch (Exception e) {

            throw new RuntimeException("Encryption Error: " + e.getMessage());

        }

    }

    // encryption
    // decryption
    public static String decrypt(String value) {

        try {

            byte[] combined = Base64.getDecoder().decode(value); //decode the value, Base64 -> binary data

            //extract the iv and ciphertext
            byte[] iv = new byte[16]; // for extract ciphetText we need to get iv

            byte[] cipherText = new byte[combined.length - 16]; //extract the ciphertext from iv

            System.arraycopy(combined, 0, iv, 0, 16); // get the first 16 bytes from combined and put them in to the iv array
            System.arraycopy(combined, 16, cipherText, 0, cipherText.length); // gte the second values(from 16) and put them in to the ciphetText array

            //generate the random iv
            IvParameterSpec ivParameterSpec = new IvParameterSpec(iv);

            SecretKeySpec secretKeySpec = new SecretKeySpec(SECRET_KEY.getBytes(), "AES");

            //initializing the cipher
            Cipher cipher = Cipher.getInstance("AES/CBC/PKCS5Padding");//encryption engine
            cipher.init(Cipher.DECRYPT_MODE, secretKeySpec, ivParameterSpec);

            //initializing the cipher
            //decrypt
            byte[] decrypted = cipher.doFinal(cipherText);

            return new String(decrypted, StandardCharsets.UTF_8);

        } catch (Exception e) {

            throw new RuntimeException("Decryption Error: " + e.getMessage());

        }

    }

    // decryption
    
}
