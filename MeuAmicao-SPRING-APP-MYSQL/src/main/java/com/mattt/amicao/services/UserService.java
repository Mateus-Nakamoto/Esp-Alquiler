package com.mattt.amicao.services;

import com.mattt.amicao.dto.AuthenticationRequest;
import com.mattt.amicao.dto.AuthenticationResponse;
import com.mattt.amicao.dto.UserDto;
import com.mattt.amicao.exceptions.InvalidTokenException;
import com.mattt.amicao.models.User;

import jakarta.mail.MessagingException;

public interface UserService extends AbstractService<UserDto>{

    Integer validateAccount(Integer id);

    Integer invalidateAccount(Integer id);

    AuthenticationResponse register(UserDto userDto);

    AuthenticationResponse authenticate(AuthenticationRequest request);
    
    boolean verifyUser(final String token) throws InvalidTokenException;
}

