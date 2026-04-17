package com.mattt.amicao.controllers;

import com.mattt.amicao.dto.PetDto;
import com.mattt.amicao.services.PetService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/pets")
@RequiredArgsConstructor
@Tag(name = "pet")
public class PetController {
    private final PetService service;

    @PostMapping("/")
    public ResponseEntity<Integer> save(
            @RequestBody PetDto addressDto
    ){
        return ResponseEntity.ok(service.save(addressDto));
    }

    @GetMapping("/")
    public ResponseEntity<List<PetDto>> findAll(){
        return ResponseEntity.ok(service.findAll());
    }

    @GetMapping("/{pet-id}")
    public ResponseEntity<PetDto> findById(
            @PathVariable("pet-id") Integer addressId
    ){
        return ResponseEntity.ok(service.findById(addressId));
    }

    @DeleteMapping("/{pet-id}")
    public ResponseEntity<Void> delete(
            @PathVariable("pet-id") Integer addressId
    ){
        service.delete(addressId);
        return ResponseEntity.accepted().build();
    }

            @GetMapping("/users/{user-id}")
    public ResponseEntity<List<PetDto>> findAddressByUserId(
            @PathVariable("user-id") Integer userId
    ){
        return ResponseEntity.ok(service.findAddressByUserId(userId));
    }
}
