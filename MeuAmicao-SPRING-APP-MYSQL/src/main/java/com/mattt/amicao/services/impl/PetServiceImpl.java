package com.mattt.amicao.services.impl;

import com.mattt.amicao.dto.PetDto;
import com.mattt.amicao.models.Pet;
import com.mattt.amicao.repositories.PetRepository;
import com.mattt.amicao.services.PetService;
import com.mattt.amicao.validators.ObjectsValidator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import jakarta.persistence.EntityNotFoundException;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PetServiceImpl implements PetService {

    private final PetRepository repository;
    private final ObjectsValidator<PetDto> validator;

    @Override
    public Integer save(PetDto dto) {
        validator.validate(dto);
        Pet pet= PetDto.toEntity(dto);
        return repository.save(pet).getId();
    }

    @Override
    public List<PetDto> findAll() {
        return repository.findAll()
                .stream()
                .map(PetDto::fromEntity)
                .collect(Collectors.toList());
    }

    @Override
    public PetDto findById(Integer id) {
        return repository.findById(id)
                .map(PetDto::fromEntity)
                .orElseThrow(() -> new EntityNotFoundException("No pet was found with the ID "+id));
    }

    @Override
    public void delete(Integer id) {
        // todo check delete
        repository.deleteById(id);
    }

        @Override
    public List<PetDto> findAddressByUserId(Integer userId) {
        return repository.findAddressByUserId(userId)
                .stream()
                .map(PetDto::fromEntity)
                .collect(Collectors.toList());
    }
}
