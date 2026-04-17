package com.mattt.amicao.dto;

import com.mattt.amicao.models.User;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import com.fasterxml.jackson.annotation.JsonSubTypes.Type;
import com.mattt.amicao.models.Pet;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
@AllArgsConstructor
public class PetDto {
    private Integer id;
        @NotNull(message = "The petNome field cannot be empty")
        @NotEmpty(message = "The petNome field cannot be empty")
        @NotBlank(message = "The petNome field cannot be empty")
    private String petNome;
        @NotNull(message = "The house number field cannot be empty")
    private String petIdade;
    private String cidade;
        @NotNull(message = "estado field cannot be empty")
        @NotEmpty(message = "estado field cannot be empty")
        @NotBlank(message = "estado field cannot be empty")
    private String estado;
    private String petContato;
    private String petLinkUrl;

    private Integer userId;

    public static PetDto fromEntity(Pet pet){
        return PetDto.builder()
                .id(pet.getId())
                .petNome(pet.getPetNome())
                .petIdade(pet.getPetIdade())
                .cidade(pet.getCidade())
                .estado(pet.getEstado())    
                .petContato(pet.getPetContato())
                .petLinkUrl(pet.getPetLinkUrl())
                .userId(pet.getUser().getId())
                .build();
    }

    public static Pet toEntity(PetDto petDto){
        return Pet.builder()
                .id(petDto.getId())
                .petNome(petDto.getPetNome())
                .petIdade(petDto.getPetIdade())
                .cidade(petDto.getCidade())
                .estado(petDto.getEstado())
                .petContato(petDto.getPetContato())
                .petLinkUrl(petDto.getPetLinkUrl())
                .user(
                        User.builder()
                                .id(petDto.getUserId())
                                .build()
                )
                .build();
    }
}
