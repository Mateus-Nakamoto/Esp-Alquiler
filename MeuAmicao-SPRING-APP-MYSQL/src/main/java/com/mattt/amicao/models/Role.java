package com.mattt.amicao.models;

import lombok.*;
import lombok.experimental.SuperBuilder;

import jakarta.persistence.*;

@Data
@SuperBuilder
@AllArgsConstructor
@NoArgsConstructor
@Entity
public class Role extends AbstractEntity{

    private String name;

    @ManyToOne
    @JoinColumn(name = "id_user")
    private User user;
}
