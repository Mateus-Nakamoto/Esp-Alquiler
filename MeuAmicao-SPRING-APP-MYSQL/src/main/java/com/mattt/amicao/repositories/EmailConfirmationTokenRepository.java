package com.mattt.amicao.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.mattt.amicao.models.EmailConfirmationToken;

import java.util.List;
import java.util.Optional;

@Repository
public interface EmailConfirmationTokenRepository extends JpaRepository<EmailConfirmationToken, Integer> {
   EmailConfirmationToken findByToken(String token);
}
