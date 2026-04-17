package com.mattt.amicao.models;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Data
@SuperBuilder
@NoArgsConstructor
@MappedSuperclass
@EntityListeners(AuditingEntityListener.class)

public class AbstractEntity {
    @Id
    @GeneratedValue
    private Integer id;

    @CreationTimestamp
@Column(nullable = false, updatable = false)
private LocalDateTime createdDate;
 
@UpdateTimestamp
private LocalDateTime lastModifiedDate;
 
}
