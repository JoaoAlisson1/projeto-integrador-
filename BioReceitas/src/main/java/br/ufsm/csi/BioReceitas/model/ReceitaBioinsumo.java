package br.ufsm.csi.BioReceitas.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "receita_bioinsumo")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ReceitaBioinsumo {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Double quantidade;

    private String unidade;

    @ManyToOne
    @JoinColumn(name = "id_receita")
    private Receita receita;

    @ManyToOne
    @JoinColumn(name = "id_bioinsumo")
    private Bioinsumo bioinsumo;
}
