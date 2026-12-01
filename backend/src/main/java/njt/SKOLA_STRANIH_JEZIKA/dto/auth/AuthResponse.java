/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.dto.auth;

/**
 *
 * @author anjap
 */
import njt.SKOLA_STRANIH_JEZIKA.dto.UserDto;
public class AuthResponse { 
    private String token; 
    private UserDto user; // Osnovni detalji korisnika

    public AuthResponse() {} 
    public AuthResponse(String token, UserDto user){ 
        this.token = token; this.user = user; 
    } 
    public String getToken(){ return token; } 
    public void setToken(String token){ this.token = token; } 
    public UserDto getUser(){ return user; } 
    public void setUser(UserDto user){ this.user = user; } 
}