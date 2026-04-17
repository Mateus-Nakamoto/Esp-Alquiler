package com.mattt.amicao.models;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

import jakarta.persistence.*;

@Data
@SuperBuilder
@AllArgsConstructor
@NoArgsConstructor
@Entity
public class Pet extends AbstractEntity{

    private String petNome;
    private String petIdade;
    private String cidade;
    private String estado;
    private String petContato;
    private String petLinkUrl;

    @ManyToOne
    @JoinColumn(name = "id_user")
    private User user;
}
