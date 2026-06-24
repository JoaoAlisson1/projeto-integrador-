package br.ufsm.csi.BioReceitas.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.UUID;

@Entity
@Table(name = "cultura")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Cultura {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String nome;

    private String nomeCientifico;

    private String categoria;
}
