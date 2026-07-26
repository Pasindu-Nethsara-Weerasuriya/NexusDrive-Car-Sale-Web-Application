/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.nexusdrive.nexus_drive_backend.util;

import io.github.cdimascio.dotenv.Dotenv;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.cert.X509Certificate;
import javax.net.ssl.HttpsURLConnection;
import javax.net.ssl.SSLContext;
import javax.net.ssl.TrustManager;
import javax.net.ssl.X509TrustManager;
import org.springframework.stereotype.Component;

/**
 *
 * @author pneth
 */

@Component
public class BrevoMail {
    
    private static final Dotenv dotenv = Dotenv.configure().ignoreIfMalformed().ignoreIfMissing().load(); //for load the env
    
    private static final String API_KEY = dotenv.get("BREVO_MAIL_API_KEY");

    private static final String SENDER_EMAIL = "pasindunethsaraweerasuriya01@gmail.com"; 
    private static final String SENDER_NAME = "NexusDrive Security";

    public void sendEmail(String toEmail, String subject, String htmlContent) {
        
        System.out.println("sendEmailService call");
        
        try {
            
            // start of the ssl bypass code
            TrustManager[] trustAllCerts = new TrustManager[]{
                
                new X509TrustManager() {

                    public X509Certificate[] getAcceptedIssuers() {

                        return null;

                    }

                    public void checkClientTrusted(X509Certificate[] certs, String authType) {

                    }

                    public void checkServerTrusted(X509Certificate[] certs, String authType) {

                    }

                }

            };

            SSLContext sc = SSLContext.getInstance("SSL");

            sc.init(null, trustAllCerts, new java.security.SecureRandom());

            HttpsURLConnection.setDefaultSSLSocketFactory(sc.getSocketFactory());

            // END SSL BYPASS CODE
            
            URL url = new URL("https://api.brevo.com/v3/smtp/email");
            
            HttpURLConnection conn = (HttpURLConnection) url.openConnection();

            conn.setRequestMethod("POST");
            conn.setRequestProperty("accept", "application/json");
            conn.setRequestProperty("api-key", API_KEY);
            conn.setRequestProperty("content-type", "application/json");
            conn.setDoOutput(true);

            String safeHtml = htmlContent.replace("\"", "\\\""); // Escape quotes

            String jsonInputString = String.format(
                    
                "{" +
                "  \"sender\": { \"name\": \"%s\", \"email\": \"%s\" }," +
                "  \"to\": [ { \"email\": \"%s\" } ]," +
                "  \"subject\": \"%s\"," +
                "  \"htmlContent\": \"%s\"" +
                "}",
                    
                SENDER_NAME, SENDER_EMAIL, toEmail, subject, safeHtml
                    
            );
            
            System.out.println("mail send to admin from brevo mail sender");

            try (OutputStream os = conn.getOutputStream()) {
                
                byte[] input = jsonInputString.getBytes(StandardCharsets.UTF_8);
                os.write(input, 0, input.length);
                
            }

            int responseCode = conn.getResponseCode();
            
            //System.out.println("Brevo Email Status: " + responseCode); // 201 means Success

        } catch (Exception e) {
            
            e.printStackTrace();
            
        }
        
    }
    
}
