package com.example.JobPortal.service;

import com.example.JobPortal.dto.UserDTO;
import com.example.JobPortal.model.User;

import java.util.List;

public interface UserService {
    User registerUser(User user);
    User loginUser(String email, String password);
    List<UserDTO> getAllUsers();
    UserDTO getUserByEmail(String email);
}
