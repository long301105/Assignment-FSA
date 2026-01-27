package com.product.productapi.entity;

import com.product.productapi.enums.UserRole;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Table(name = "users")
public class User {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  Long id;

  @Column
  private String username;

  @Column
  private String password;

  @Column
  private String fullname;

  @Enumerated(EnumType.STRING)
  private UserRole role;

  @Column
  private LocalDate birthday;

  @Column
    private String phone;
}
