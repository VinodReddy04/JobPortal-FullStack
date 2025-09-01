//package com.example.JobPortal.controller;
//
//import com.example.JobPortal.dto.UserDTO;
//import com.example.JobPortal.model.User;
//import com.example.JobPortal.service.UserService;
//import jakarta.validation.Valid;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.List;
//
//@RestController
//@RequestMapping("/api/users")
//@CrossOrigin(origins = "*")
//public class UserController {
//
//    @Autowired
//    private UserService userService;
//
//    // ✅ Register user
//    @PostMapping("/register")
//    public User registerUser(@Valid @RequestBody User user) {
//        System.out.println("Incoming Full Name: " + user.getFullName());
//        System.out.println("Incoming Phone: " + user.getPhoneNumber());
//        return userService.registerUser(user);
//    }
//
//    // ✅ Login user
//    @PostMapping("/login")
//    public User loginUser(@RequestBody User loginRequest) {
//        return userService.loginUser(loginRequest.getEmail(), loginRequest.getPassword());
//    }
//
//    // ✅ Get all users
//    @GetMapping("/all")
//    public List<UserDTO> getAllUsers() {
//        return userService.getAllUsers();
//    }
//
//    // ✅ Get user by email
//    @GetMapping("/{email}")
//    public UserDTO getUserByEmail(@PathVariable String email) {
//        return userService.getUserByEmail(email);
//    }
//}
//package com.example.JobPortal.controller;
//
//import com.example.JobPortal.dto.UserDTO;
//import com.example.JobPortal.model.User;
//import com.example.JobPortal.service.UserService;
//import jakarta.validation.Valid;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.List;
//
//@RestController
//@RequestMapping("/api/users")
//@CrossOrigin(origins = "*")
//public class UserController {
//
//    @Autowired
//    private UserService userService;
//
//    // ✅ Register user
//    @PostMapping("/register")
//    public User registerUser(@Valid @RequestBody User user) {
//        System.out.println("Incoming Full Name: " + user.getFullName());
//        System.out.println("Incoming Phone: " + user.getPhoneNumber());
//        return userService.registerUser(user);
//    }
//
//    // ✅ Login user with error messages
//    @PostMapping("/login")
//    public ResponseEntity<?> loginUser(@RequestBody User loginRequest) {
//        User user = userService.findByEmail(loginRequest.getEmail());
//
//        if (user == null) {
//            return ResponseEntity.badRequest().body("❌ User not found");
//        }
//
//        if (!user.getPassword().equals(loginRequest.getPassword())) {
//            return ResponseEntity.badRequest().body("❌ Invalid password");
//        }
//
//        return ResponseEntity.ok(user);
//    }
//
//    // ✅ Get all users
//    @GetMapping("/all")
//    public List<UserDTO> getAllUsers() {
//        return userService.getAllUsers();
//    }
//
//    // ✅ Get user by email
//    @GetMapping("/{email}")
//    public UserDTO getUserByEmail(@PathVariable String email) {
//        return userService.getUserByEmail(email);
//    }
//}
package com.example.JobPortal.controller;

import com.example.JobPortal.dto.UserDTO;
import com.example.JobPortal.model.User;
import com.example.JobPortal.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public User registerUser(@Valid @RequestBody User user) {
        System.out.println("Incoming Full Name: " + user.getFullName());
        System.out.println("Incoming Phone: " + user.getPhoneNumber());
        return userService.registerUser(user);
    }

    @PostMapping("/login")
    public User loginUser(@RequestBody User loginRequest) {
        UserDTO existingUser = userService.getUserByEmail(loginRequest.getEmail());

        if (existingUser == null) {
            throw new RuntimeException("User not found"); // handled by frontend
        }

        User loggedInUser = userService.loginUser(loginRequest.getEmail(), loginRequest.getPassword());
        if (loggedInUser == null) {
            throw new RuntimeException("Invalid password");
        }

        return loggedInUser;
    }

    @GetMapping("/all")
    public List<UserDTO> getAllUsers() {
        return userService.getAllUsers();
    }

    @GetMapping("/{email}")
    public UserDTO getUserByEmail(@PathVariable String email) {
        return userService.getUserByEmail(email);
    }
}