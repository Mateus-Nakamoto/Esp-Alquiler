package com.mattt.amicao.services;

import java.util.List;

import com.mattt.amicao.dto.PetDto;

public interface PetService extends AbstractService<PetDto> {
    
    List<PetDto> findAddressByUserId(Integer userId);
}
