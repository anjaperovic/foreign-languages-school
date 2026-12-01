/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package njt.SKOLA_STRANIH_JEZIKA.dto;
import com.fasterxml.jackson.annotation.JsonProperty;

/**
 *
 * @author anjap
 */
public class UserDto {
    private Long id;
    @JsonProperty("username")
    private String username;

    public UserDto() {}
    public UserDto(Long id, String username) {
        this.id = id;
        this.username = username;
    }
    // Geteri i seteri
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
}
