package com.mattt.amicao.dto;

import com.mattt.amicao.models.User;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

@Getter
@Setter
@Builder
@AllArgsConstructor
public class UserDto {

    private Integer id;

    @NotNull(message = "The first name must not be empty")
    @NotEmpty(message = "The first name must not be empty")
    @NotBlank(message = "The first name must not be empty")
    private String firstname;

    @NotNull(message = "The last name must not be empty")
    @NotEmpty(message = "The last name must not be empty")
    @NotBlank(message = "The last name must not be empty")
    private String lastname;

    @NotNull(message = "The username must not be empty")
    @NotEmpty(message = "The username must not be empty")
    @NotBlank(message = "The username must not be empty")
    @Email(message = "Please enter a valid email")
    private String username;

    @NotNull(message = "Password must not be empty")
    @NotEmpty(message = "Password must not be empty")
    @NotBlank(message = "Password must not be empty")
    @Size(min = 8, max=50, message = "The password must be between 8 and 5 characters")
    private String password;

    public static UserDto fromEntity(User user){
        return UserDto.builder()
                .id(user.getId())
                .firstname(user.getFirstname())
                .lastname(user.getLastname())
                .username(user.getUsername())
                .password(user.getPassword())
                .build();
    }

    public static User toEntity(UserDto userDto){
        return User.builder()
                .id(userDto.getId())
                .firstname(userDto.getFirstname())
                .lastname(userDto.getLastname())
                .username(userDto.getUsername())
                .password(userDto.getPassword())
                .build();
    }
}
