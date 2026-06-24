package br.ufsm.csi.BioReceitas.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.UUID;

@Entity
@Table(name = "doenca")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Doenca {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String nome;

    private String agenteCausal;

    @Column(columnDefinition = "TEXT")
    private String descricao;
}
