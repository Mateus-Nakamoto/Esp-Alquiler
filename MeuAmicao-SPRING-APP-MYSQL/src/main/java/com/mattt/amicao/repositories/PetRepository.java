package com.mattt.amicao.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.mattt.amicao.models.Pet;


public interface PetRepository extends JpaRepository<Pet, Integer> {

    List<Pet> findAddressByUserId(Integer userId);
}
