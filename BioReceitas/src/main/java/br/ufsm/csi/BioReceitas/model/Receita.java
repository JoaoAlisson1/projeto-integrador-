package br.ufsm.csi.BioReceitas.model;

import br.ufsm.csi.BioReceitas.model.enums.StatusReceita;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "receita")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Receita {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, length = 200)
    private String nome;

    @Column(columnDefinition = "TEXT")
    private String descricao;

    @Column(columnDefinition = "TEXT")
    private String modoAplicacao;

    @Column(columnDefinition = "TEXT")
    private String modoPreparo; // testes

    private String intervaloAplicacao;

    @Column(columnDefinition = "TEXT")
    private String observacoes;

    private StatusReceita statusReceita;

    private LocalDateTime dataCriacao = LocalDateTime.now();

    @ManyToOne
    @JoinColumn(name = "id_usuario")
    private Usuario usuario;

    @ManyToMany
    @JoinTable(
            name = "receita_cultura",
            joinColumns = @JoinColumn(name = "id_receita"),
            inverseJoinColumns = @JoinColumn(name = "id_cultura")
    )
    private List<Cultura> culturas;

    @ManyToMany
    @JoinTable(
            name = "receita_praga",
            joinColumns = @JoinColumn(name = "id_receita"),
            inverseJoinColumns = @JoinColumn(name = "id_praga")
    )
    private List<Praga> pragas;

    @ManyToMany
    @JoinTable(
            name = "receita_doenca",
            joinColumns = @JoinColumn(name = "id_receita"),
            inverseJoinColumns = @JoinColumn(name = "id_doenca")
    )
    private List<Doenca> doencas;

    @OneToMany(mappedBy = "receita", cascade = CascadeType.ALL, orphanRemoval = true)

    private List<ReceitaBioinsumo> bioinsumos;

}
