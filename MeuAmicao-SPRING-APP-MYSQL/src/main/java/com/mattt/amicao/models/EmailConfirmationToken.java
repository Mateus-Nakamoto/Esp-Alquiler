package com.mattt.amicao.models;

import com.mattt.amicao.dto.UserDto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;
import org.hibernate.annotations.CreationTimestamp;


import jakarta.persistence.*;
import java.time.LocalDateTime;

@Data
@SuperBuilder
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name="email_confirmation_token")

public class EmailConfirmationToken {

    @Id
    @GeneratedValue
    private Integer id;
    private String token;
    @CreationTimestamp
    private LocalDateTime timeStamp;
    @OneToOne()
    @JoinColumn(name = "id_user")
    private User user;
    
}
