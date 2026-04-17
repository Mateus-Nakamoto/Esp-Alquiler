package com.mattt.amicao.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import com.mattt.amicao.models.User;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Integer> {

    Optional<User> findByUsername(String username);
}
